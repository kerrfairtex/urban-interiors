import crypto from 'crypto'
import { db, isUuid, toOrder, withEvents } from '../../lib/db'
import { withUser } from '../../lib/auth'
import { priceCart } from '../../lib/cart'
import { CheckoutValidation } from '../../utils/validate'

import { getDelivery } from '../../lib/settings'
import { deliveryFee } from '../../utils/delivery'
import { CANCEL_REASONS, CUSTOMER_CANCELLABLE, makeOrderRef } from '../../utils/orderTracking'
import { notifyNewOrder, notifyOrderCancelled } from '../../lib/notify'

export default withUser(async (req, res, user) => {
    const sql = await db()

    if (req.method === 'GET') {
        const rows = await sql`SELECT * FROM orders WHERE user_id = ${user.id} ORDER BY created_at DESC`
        return res.status(200).json({ orders: (await withEvents(sql, rows)).map(toOrder) })
    }

    if (req.method === 'POST') {
        const info = req.body || {}
        const fullname = String(info.fullname || '').trim()
        const phone = String(info.phone || '').trim()
        const state = String(info.state || '').trim()
        const city = String(info.city || '').trim()
        const address = String(info.address || '').trim()
        const errors = CheckoutValidation(fullname, phone, state, city, address)
        if (Object.keys(errors).length) return res.status(400).json({ error: Object.values(errors)[0] })

        const cart = await priceCart(sql, user.cart?.items)
        const ids = Object.keys(cart.items)
        if (!ids.length) return res.status(400).json({ error: 'Your cart is empty.' })

        const products = await sql`SELECT * FROM products WHERE id = ANY(${ids}::uuid[])`
        const items = products.map(p => ({
            pid: p.id,
            title: p.product_name,
            category: p.category,
            price: cart.items[p.id].unitPrice,
            img: p.images[0] || null,
            quantity: cart.items[p.id].quantity,
            options: cart.items[p.id].options,
            color: cart.items[p.id].color
        }))

        // The fee comes from the admin's current delivery settings (and the customer's town,
        // for free-delivery areas), never from the browser.
        const fee = deliveryFee(cart.totalPrice, await getDelivery(sql), city)
        const emptyCart = { totalItems: 0, totalPrice: 0, items: {} }
        // The order, its first tracking event and the emptied cart are saved together.
        // The reference is random; on the very unlikely clash with an existing one, try a new one.
        let orderRows
        for (let attempt = 0; ; attempt++) {
            try {
                ;[orderRows] = await sql.transaction([
                    sql`WITH o AS (
                            INSERT INTO orders (user_id, ref, total_price, delivery_fee, fullname, email, phone, state, city, address, items)
                            VALUES (${user.id}, ${makeOrderRef(crypto.randomBytes)}, ${cart.totalPrice + fee}, ${fee},
                                    ${fullname}, ${user.email}, ${phone}, ${state}, ${city}, ${address},
                                    ${JSON.stringify(items)}::jsonb)
                            RETURNING *
                        ), e AS (
                            INSERT INTO order_events (order_id, status) SELECT id, 'Pending' FROM o
                        )
                        SELECT * FROM o`,
                    sql`UPDATE users SET cart = ${JSON.stringify(emptyCart)}::jsonb WHERE id = ${user.id}`
                ])
                break
            } catch (e) {
                if (attempt < 2 && e.code === '23505' && /orders_ref_idx/.test(e.constraint || e.message)) continue
                throw e
            }
        }
        const [order] = await withEvents(sql, orderRows)

        // Email the owner. The order is already saved, so a failed email never fails it.
        const host = req.headers['x-forwarded-host'] || req.headers.host
        try {
            await notifyNewOrder({ order: toOrder(order), siteUrl: host ? `https://${host}` : '' })
        } catch (e) {
            console.error('New order email failed:', e.message)
        }
        return res.status(201).json({ order: toOrder(order), cart: emptyCart })
    }

    // The customer cancels their own order. Only while it is still Pending (not yet being
    // made); the check and the change happen in one statement, so a shop update at the same
    // moment can't be overwritten.
    if (req.method === 'PATCH') {
        const { orderId } = req.body || {}
        if (!isUuid(orderId) || req.body?.action !== 'cancel') return res.status(400).json({ error: 'Invalid request' })
        const reason = CANCEL_REASONS.includes(req.body.reason) ? req.body.reason : CANCEL_REASONS[CANCEL_REASONS.length - 1]
        const details = String(req.body.details ?? '').trim().slice(0, 500)
        const note = details ? `${reason}: ${details}` : reason

        const rows = await sql`
            WITH o AS (
                UPDATE orders SET status = 'Cancelled'
                WHERE id = ${orderId} AND user_id = ${user.id} AND status = ANY(${CUSTOMER_CANCELLABLE})
                RETURNING *
            ), e AS (
                INSERT INTO order_events (order_id, status, note, by_customer) SELECT id, 'Cancelled', ${note}, TRUE FROM o
            )
            SELECT * FROM o`
        if (!rows.length) {
            const [existing] = await sql`SELECT status FROM orders WHERE id = ${orderId} AND user_id = ${user.id}`
            if (!existing) return res.status(404).json({ error: 'Order not found' })
            if (existing.status === 'Cancelled') return res.status(409).json({ error: 'This order is already cancelled.' })
            return res.status(409).json({ error: 'We have already started on this order, so it can no longer be cancelled online. Please call or message us.' })
        }
        const [order] = await withEvents(sql, rows)

        const host = req.headers['x-forwarded-host'] || req.headers.host
        try {
            await notifyOrderCancelled({ order: toOrder(order), reason: note, siteUrl: host ? `https://${host}` : '' })
        } catch (e) {
            console.error('Cancel email failed:', e.message)
        }
        return res.status(200).json({ order: toOrder(order) })
    }

    return res.status(405).end()
})
