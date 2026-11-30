import { db } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { describeSelection } from '../../../utils/productOptions'

// CSV downloads of all orders or all inquiries, for spreadsheets and bookkeeping.
const TZ = 'Asia/Manila'

const cell = (v) => {
    let s = v === null || v === undefined ? '' : String(v)
    // A leading = + - @ would make Excel/Sheets run the cell as a formula.
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
const toCsv = (header, rows) =>
    // The BOM makes Excel read ₱ and accented names correctly.
    '﻿' + [header, ...rows].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'

const when = (d) => new Date(d).toLocaleString('en-PH', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
})

export default withUser(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const type = req.query.type
    const sql = await db()
    let csv

    if (type === 'orders') {
        const rows = await sql`SELECT * FROM orders ORDER BY created_at DESC`
        csv = toCsv(
            ['Reference', 'Date', 'Status', 'Customer', 'Email', 'Phone', 'Province', 'City', 'Address', 'Items', 'Item count', 'Total (PHP)'],
            rows.map(o => {
                const items = o.items || []
                return [
                    o.ref, when(o.created_at), o.status, o.fullname, o.email, o.phone, o.state, o.city, o.address,
                    items.map(i => `${i.title} x${i.quantity}${i.options ? ` (${describeSelection(i.options)})` : ''}`).join('; '),
                    items.reduce((n, i) => n + (Number(i.quantity) || 0), 0),
                    Number(o.total_price)
                ]
            }))
    } else if (type === 'inquiries') {
        const rows = await sql`SELECT * FROM inquiries ORDER BY created_at DESC`
        csv = toCsv(
            ['Date', 'Status', 'Name', 'Phone', 'Email', 'Product', 'Options', 'Quoted price (PHP)', 'Message'],
            rows.map(i => [
                when(i.created_at), i.status, i.name, i.phone, i.email, i.product_name,
                describeSelection(i.selection), i.quoted_price === null ? '' : Number(i.quoted_price), i.message
            ]))
    } else {
        return res.status(400).json({ error: 'Choose orders or inquiries' })
    }

    const date = new Date().toLocaleDateString('en-CA', { timeZone: TZ })
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', `attachment; filename="ka-elton-${type}-${date}.csv"`)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).send(csv)
}, { admin: true })
