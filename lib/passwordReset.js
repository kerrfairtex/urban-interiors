// Server-only: one-time "set a new password" links.
// The link carries a random token; only its SHA-256 hash is stored, so a database
// leak can't be turned into working links. Links last 1 hour and work once.
import crypto from 'crypto'
import { siteUrl } from './site'

export const RESET_TTL_MINUTES = 60

const hashToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex')

// The address the link points to. Pinned to the production address where known, so a
// forged Host header can't make the emailed link point somewhere else.
export const resetBaseUrl = (req) => {
    if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '')
    if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL)
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    return siteUrl(req)
}

// Makes a new link for the account and returns its full URL.
export const createResetLink = async (sql, req, userId) => {
    const token = crypto.randomBytes(32).toString('base64url')
    await sql`INSERT INTO password_resets (token_hash, user_id, expires_at)
        VALUES (${hashToken(token)}, ${userId}, now() + make_interval(mins => ${RESET_TTL_MINUTES}))`
    return `${resetBaseUrl(req)}/reset-password?token=${token}`
}

// How many links were made for this account in the last hour (to stop email flooding).
export const recentResetCount = async (sql, userId) => {
    const rows = await sql`SELECT count(*)::int AS n FROM password_resets
        WHERE user_id = ${userId} AND created_at > now() - interval '1 hour'`
    return rows[0].n
}

// The account a still-valid token belongs to, or null.
export const findResetUser = async (sql, token) => {
    if (typeof token !== 'string' || token.length < 20 || token.length > 100) return null
    const rows = await sql`SELECT u.* FROM password_resets r JOIN users u ON u.id = r.user_id
        WHERE r.token_hash = ${hashToken(token)} AND r.used_at IS NULL AND r.expires_at > now()`
    return rows[0] || null
}

// Sets the new password if the token is still valid. Claiming the token is a single
// UPDATE, so a link can't be used twice. Every other open link for the account is
// closed too. Returns the updated user or null.
export const redeemResetToken = async (sql, token, passwordHash) => {
    if (typeof token !== 'string' || token.length < 20 || token.length > 100) return null
    const claimed = await sql`UPDATE password_resets SET used_at = now()
        WHERE token_hash = ${hashToken(token)} AND used_at IS NULL AND expires_at > now()
        RETURNING user_id`
    if (!claimed.length) return null
    const userId = claimed[0].user_id
    const [rows] = await sql.transaction([
        sql`UPDATE users SET password_hash = ${passwordHash}, password_changed_at = now(), session_version = session_version + 1
            WHERE id = ${userId} RETURNING *`,
        sql`UPDATE password_resets SET used_at = now() WHERE user_id = ${userId} AND used_at IS NULL`
    ])
    return rows[0] || null
}
