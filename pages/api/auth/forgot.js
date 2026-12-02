// POST { email } -> emails a one-time "set a new password" link if the account exists.
// The reply is the same either way, so this can't be used to check who has an account.
import { db } from '../../../lib/db'
import { withErrors } from '../../../lib/auth'
import { sendPasswordReset } from '../../../lib/notify'
import { RESET_TTL_MINUTES, createResetLink, recentResetCount } from '../../../lib/passwordReset'

const DONE = { ok: true }

export default withErrors(async (req, res) => {
    if (req.method !== 'POST') return res.status(405).end()
    const email = String(req.body?.email || '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
        return res.status(400).json({ error: 'Enter a valid email address.' })

    const sql = await db()
    const rows = await sql`SELECT id, fullname, email FROM users WHERE email = ${email}`
    const user = rows[0]
    // At most 3 emails an hour per account, so nobody can flood someone's inbox.
    if (!user || (await recentResetCount(sql, user.id)) >= 3) return res.status(200).json(DONE)

    const link = await createResetLink(sql, req, user.id)
    try {
        await sendPasswordReset({ to: user.email, fullname: user.fullname, link, minutes: RESET_TTL_MINUTES })
    } catch (e) {
        console.error('Password reset email failed:', e.message)
    }
    return res.status(200).json(DONE)
})
