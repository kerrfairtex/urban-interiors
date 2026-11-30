import { db, withEvents } from '../../lib/db'
import { withErrors } from '../../lib/auth'
import { normalizeOrderRef } from '../../utils/orderTracking'

// Public order tracking: the order reference plus the email or phone number used at
// checkout. POST so the contact details stay out of URLs and logs. Only what the
// customer needs to follow the order is returned; the delivery address is not.
export default withErrors(async (req, res) => {
    if (req.method !== 'POST') return res.status(405).end()
    const ref = normalizeOrderRef(req.body?.ref)
    const contact = String(req.body?.contact || '').trim().slice(0, 200)
    if (!ref || !contact) return res.status(400).json({ error: 'Enter your order reference and your email or phone number.' })

    const isEmail = contact.includes('@')
    const digits = contact.replace(/\D/g, '')
    // The last 10 digits, so 09171234567 and +63 917 123 4567 match each other.
    const phoneTail = digits.slice(-10)
    if (!isEmail && phoneTail.length < 7) return res.status(400).json({ error: 'Please enter a valid email or phone number.' })

    const sql = await db()
    const rows = isEmail
        ? await sql`SELECT * FROM orders WHERE ref = ${ref} AND lower(email) = ${contact.toLowerCase()}`
        : await sql`SELECT * FROM orders WHERE ref = ${ref}
                    AND right(regexp_replace(phone, '\\D', '', 'g'), 10) = ${phoneTail}`
    if (!rows.length) {
        return res.status(404).json({ error: 'We could not find an order with that reference and contact. Please check both and try again.' })
    }

    const [o] = await withEvents(sql, rows)
    return res.status(200).json({
        order: {
            ref: o.ref,
            status: o.status,
            date: o.created_at,
            totalPrice: Number(o.total_price),
            city: o.city,
            events: o.events,
            items: (o.items || []).map(i => ({
                pid: i.pid,
                title: i.title,
                category: i.category,
                img: i.img,
                price: i.price,
                quantity: i.quantity,
                options: i.options
            }))
        }
    })
})
