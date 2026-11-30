import crypto from 'crypto'
import { db, toOrder, withEvents } from '../../lib/db'
import { withUser } from '../../lib/auth'
import { priceCart } from '../../lib/cart'
import { CheckoutValidation } from '../../utils/validate'

import { SHIPPING_FEE } from '../../utils/constants'
import { makeOrderRef } from '../../utils/orderTracking'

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

        const emptyCart = { totalItems: 0, totalPrice: 0, items: {} }
        // The order, its first tracking event and the emptied cart are saved together.
        // The reference is random; on the very unlikely clash with an existing one, try a new one.
        let orderRows
        for (let attempt = 0; ; attempt++) {
            try {
                ;[orderRows] = await sql.transaction([
                    sql`WITH o AS (
                            INSERT INTO orders (user_id, ref, total_price, fullname, email, phone, state, city, address, items)
                            VALUES (${user.id}, ${makeOrderRef(crypto.randomBytes)}, ${cart.totalPrice + SHIPPING_FEE},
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
        return res.status(201).json({ order: toOrder(order), cart: emptyCart })
    }

    return res.status(405).end()
})
