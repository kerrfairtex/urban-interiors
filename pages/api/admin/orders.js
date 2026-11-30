import { db, isUuid, toOrder, withEvents } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { ORDER_STATUSES } from '../../../utils/orderTracking'

export default withUser(async (req, res) => {
    const sql = await db()

    if (req.method === 'GET') {
        const rows = await sql`SELECT * FROM orders ORDER BY created_at DESC`
        return res.status(200).json({ orders: (await withEvents(sql, rows)).map(toOrder) })
    }

    // Sets the status and adds an entry to the order's tracking history. The note is
    // shown to the customer on their tracking page (e.g. "Delivery on Thursday morning").
    if (req.method === 'PATCH') {
        const { orderId, status } = req.body || {}
        const note = String(req.body?.note ?? '').trim().slice(0, 500)
        if (!isUuid(orderId) || !ORDER_STATUSES.includes(status))
            return res.status(400).json({ error: 'Invalid order update' })
        const [rows] = await sql.transaction([
            sql`UPDATE orders SET status = ${status} WHERE id = ${orderId} RETURNING *`,
            sql`INSERT INTO order_events (order_id, status, note)
                SELECT id, ${status}, ${note} FROM orders WHERE id = ${orderId}`
        ])
        if (!rows.length) return res.status(404).json({ error: 'Order not found' })
        const [order] = await withEvents(sql, rows)
        return res.status(200).json({ order: toOrder(order) })
    }

    return res.status(405).end()
}, { admin: true })
