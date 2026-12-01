import { db, isUuid, toBulk } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { BULK_STATUSES } from '../../../utils/bulk'

// Admin: bulk quote requests - list, and set status, quoted price and a private note.
export default withUser(async (req, res) => {
    const sql = await db()
    if (req.method === 'GET') {
        const rows = await sql`SELECT * FROM bulk_requests ORDER BY created_at DESC LIMIT 300`
        return res.status(200).json({ requests: rows.map(toBulk) })
    }
    if (req.method === 'PATCH') {
        const b = req.body || {}
        if (!isUuid(b.id)) return res.status(400).json({ error: 'Invalid request' })
        const [current] = await sql`SELECT * FROM bulk_requests WHERE id = ${b.id}`
        if (!current) return res.status(404).json({ error: 'Request not found' })
        const status = b.status === undefined ? current.status : b.status
        if (!BULK_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' })
        let quote = current.quote
        if (b.quote !== undefined) {
            if (b.quote === null || b.quote === '') quote = null
            else if (Number(b.quote) >= 0) quote = Math.round(Number(b.quote))
            else return res.status(400).json({ error: 'Enter a quote of 0 or more' })
        }
        const adminNote = b.adminNote === undefined ? current.admin_note : String(b.adminNote).trim().slice(0, 2000)
        const [row] = await sql`UPDATE bulk_requests SET status = ${status}, quote = ${quote}, admin_note = ${adminNote}, updated_at = now()
            WHERE id = ${b.id} RETURNING *`
        return res.status(200).json({ request: toBulk(row) })
    }
    return res.status(405).end()
}, { admin: true })
