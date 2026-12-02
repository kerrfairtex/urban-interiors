// Admin "Customers" tab: every account with its order totals, and staff (admin) access.
//   GET                                   -> { customers }
//   POST  { fullname, email, password, currentPassword }      -> create a staff account
//   PATCH { id, isAdmin, currentPassword }                    -> give or take away admin access
//   POST  { action: 'resetLink', id, currentPassword }         -> a one-time "set a new password"
//         link to send the customer yourself (Messenger, SMS), for when email doesn't reach them
// Changing who is an admin always needs the signed-in admin's own password, an admin
// can't remove their own access, and the last admin can never be removed.
import { db, isUuid } from '../../../lib/db'
import { hashPassword, verifyPassword, withUser } from '../../../lib/auth'
import { SignupValidation } from '../../../utils/validate'
import { RESET_TTL_MINUTES, createResetLink } from '../../../lib/passwordReset'

const list = (sql) => sql`
    SELECT u.id, u.fullname, u.email, u.is_admin AS "isAdmin", u.created_at AS "createdAt",
           COALESCE(o.orders, 0)::int AS orders,
           COALESCE(o.active, 0)::int AS "activeOrders",
           COALESCE(o.spent, 0)::float AS spent,
           o.last_order AS "lastOrder",
           o.phone, o.city
    FROM users u
    LEFT JOIN LATERAL (
        SELECT count(*) AS orders,
               count(*) FILTER (WHERE status NOT IN ('Delivered', 'Cancelled')) AS active,
               sum(total_price) FILTER (WHERE status <> 'Cancelled') AS spent,
               max(created_at) AS last_order,
               (array_agg(phone ORDER BY created_at DESC))[1] AS phone,
               (array_agg(city ORDER BY created_at DESC))[1] AS city
        FROM orders WHERE user_id = u.id
    ) o ON TRUE
    ORDER BY u.is_admin DESC, COALESCE(o.last_order, u.created_at) DESC`

const checkPassword = async (me, password) =>
    typeof password === 'string' && password.length > 0 && verifyPassword(password, me.password_hash)

export default withUser(async (req, res, me) => {
    const sql = await db()
    const b = req.body || {}

    if (req.method === 'GET') return res.status(200).json({ customers: await list(sql), me: me.id })

    if (req.method === 'POST' && b.action === 'resetLink') {
        if (!isUuid(b.id)) return res.status(400).json({ error: 'Invalid request' })
        if (!(await checkPassword(me, b.currentPassword)))
            return res.status(403).json({ error: 'Your password is incorrect.' })
        const rows = await sql`SELECT id FROM users WHERE id = ${b.id}`
        if (!rows.length) return res.status(404).json({ error: 'Account not found' })
        return res.status(200).json({ link: await createResetLink(sql, req, b.id), minutes: RESET_TTL_MINUTES })
    }

    if (req.method === 'POST') {
        const fullname = String(b.fullname || '').trim()
        const email = String(b.email || '').trim().toLowerCase()
        const password = String(b.password || '')
        const errors = SignupValidation(fullname, email, password)
        if (Object.keys(errors).length) return res.status(400).json({ error: Object.values(errors)[0] })
        if (!(await checkPassword(me, b.currentPassword)))
            return res.status(403).json({ error: 'Your password is incorrect.' })
        const existing = await sql`SELECT 1 FROM users WHERE email = ${email}`
        if (existing.length)
            return res.status(409).json({ error: 'That email already has an account. Find it in the list and use “Make admin”.' })
        await sql`INSERT INTO users (fullname, email, password_hash, is_admin)
            VALUES (${fullname}, ${email}, ${await hashPassword(password)}, TRUE)`
        return res.status(201).json({ customers: await list(sql) })
    }

    if (req.method === 'PATCH') {
        if (!isUuid(b.id) || typeof b.isAdmin !== 'boolean') return res.status(400).json({ error: 'Invalid request' })
        if (!(await checkPassword(me, b.currentPassword)))
            return res.status(403).json({ error: 'Your password is incorrect.' })
        if (!b.isAdmin && b.id === me.id)
            return res.status(400).json({ error: 'You can’t remove your own admin access. Ask another admin to do it.' })
        // Only take access away while another admin remains (checked in the same statement).
        const rows = b.isAdmin
            ? await sql`UPDATE users SET is_admin = TRUE WHERE id = ${b.id} RETURNING id`
            : await sql`UPDATE users SET is_admin = FALSE WHERE id = ${b.id}
                AND (SELECT count(*) FROM users WHERE is_admin AND id <> ${b.id}) > 0 RETURNING id`
        if (!rows.length) {
            const exists = await sql`SELECT 1 FROM users WHERE id = ${b.id}`
            return exists.length
                ? res.status(400).json({ error: 'The shop needs at least one admin.' })
                : res.status(404).json({ error: 'Account not found' })
        }
        return res.status(200).json({ customers: await list(sql) })
    }

    return res.status(405).end()
}, { admin: true })
