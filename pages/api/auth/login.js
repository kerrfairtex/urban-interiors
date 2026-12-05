import { db } from '../../../lib/db'
import { setSession, toProfile, verifyPassword, withErrors } from '../../../lib/auth'
import { clearLoginFailures, clientIp, loginBlockedFor, recordLoginFailure } from '../../../lib/loginLimit'

export default withErrors(async (req, res) => {
    if (req.method !== 'POST') return res.status(405).end()
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')
    const ip = clientIp(req)

    const sql = await db()
    const wait = await loginBlockedFor(sql, email, ip)
    if (wait) {
        res.setHeader('Retry-After', String(wait * 60))
        return res.status(429).json({
            error: `Too many sign-in attempts. Try again in ${wait} minute${wait === 1 ? '' : 's'}, or reset your password.`
        })
    }

    const rows = await sql`SELECT * FROM users WHERE email = ${email}`
    if (!rows.length || !(await verifyPassword(password, rows[0].password_hash))) {
        await recordLoginFailure(sql, email, ip)
        return res.status(401).json({ error: 'Incorrect email or password.' })
    }

    await clearLoginFailures(sql, email)
    await setSession(res, rows[0])
    return res.status(200).json({ profile: toProfile(rows[0]) })
})
