// GET  ?token=...              -> { valid, email } (so the page can say whose password it is)
// POST { token, password }     -> sets the new password, signs out every other session,
//                                 and signs this browser in.
import { db } from '../../../lib/db'
import { hashPassword, setSession, toProfile, withErrors } from '../../../lib/auth'
import { findResetUser, redeemResetToken } from '../../../lib/passwordReset'

export default withErrors(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const sql = await db()

    if (req.method === 'GET') {
        const user = await findResetUser(sql, req.query.token)
        return res.status(200).json(user ? { valid: true, email: user.email } : { valid: false })
    }

    if (req.method === 'POST') {
        const password = String(req.body?.password || '')
        if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' })
        if (password.length > 200) return res.status(400).json({ error: 'That password is too long.' })
        const user = await redeemResetToken(sql, req.body?.token, await hashPassword(password))
        if (!user) return res.status(400).json({ error: 'This link has expired or was already used. Ask for a new one.' })
        await setSession(res, user)
        return res.status(200).json({ profile: toProfile(user) })
    }

    return res.status(405).end()
})
