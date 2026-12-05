// Server-only: slows down password guessing on /api/auth/login.
// Failed sign-ins are counted per email and per IP address over a rolling window;
// past the limit, sign-in is refused (429) until the oldest failure ages out.
// A successful sign-in clears that email's failures.

const WINDOW_MINUTES = 15
const MAX_PER_EMAIL = 5   // stops guessing one account's password
const MAX_PER_IP = 20     // stops one address trying many accounts

// Vercel sets x-real-ip / x-forwarded-for to the visitor's address.
export const clientIp = (req) => {
    const real = req.headers['x-real-ip']
    if (real) return String(real).trim()
    const fwd = req.headers['x-forwarded-for']
    if (fwd) return String(fwd).split(',')[0].trim()
    return req.socket?.remoteAddress || 'unknown'
}

const keysFor = (email, ip) => [
    { key: `email:${email}`, max: MAX_PER_EMAIL },
    { key: `ip:${ip}`, max: MAX_PER_IP }
]

// Returns null if sign-in may be tried, or the whole minutes to wait.
export const loginBlockedFor = async (sql, email, ip) => {
    for (const { key, max } of keysFor(email, ip)) {
        const rows = await sql`
            SELECT count(*)::int AS n, min(created_at) AS oldest FROM login_failures
            WHERE key = ${key} AND created_at > now() - make_interval(mins => ${WINDOW_MINUTES})`
        const { n, oldest } = rows[0]
        if (n >= max) {
            const freeAt = new Date(oldest).getTime() + WINDOW_MINUTES * 60 * 1000
            return Math.max(1, Math.ceil((freeAt - Date.now()) / 60000))
        }
    }
    return null
}

export const recordLoginFailure = async (sql, email, ip) => {
    for (const { key } of keysFor(email, ip)) {
        await sql`INSERT INTO login_failures (key) VALUES (${key})`
    }
    // Housekeeping: nothing older than a day is ever needed.
    await sql`DELETE FROM login_failures WHERE created_at < now() - interval '1 day'`
}

export const clearLoginFailures = async (sql, email) => {
    await sql`DELETE FROM login_failures WHERE key = ${`email:${email}`}`
}
