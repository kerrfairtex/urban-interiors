// Server-only: the site's public address, and whether search engines should index it.

// SITE_URL (optional env var) pins the address, e.g. https://www.example.com once a
// custom domain is connected. Otherwise the address the request came in on is used.
export const siteUrl = (req) => {
    if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '')
    const host = req.headers['x-forwarded-host'] || req.headers.host || ''
    const proto = /^(localhost|127\.)/.test(host) ? 'http' : 'https'
    return `${proto}://${host}`
}

// Preview builds and one-off deployment URLs (e.g. name-abc123xyz-team.vercel.app) are copies
// of the site; only the production address should show up in search results.
export const isIndexable = (req) => {
    if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') return false
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    if (/^localhost|^127\./.test(host)) return false
    // VERCEL_URL is this deployment's one-off address (set by Vercel on every deployment).
    if (process.env.VERCEL_URL && host.toLowerCase() === process.env.VERCEL_URL.toLowerCase()) return false
    return true
}

// The address for pages built ahead of time, which have no request to read it from:
// SITE_URL if set, else the production address Vercel provides (also used on preview copies,
// so their links and previews point at the real shop), else this deployment's own address.
export const builtSiteUrl = () => {
    if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '')
    const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    return host ? `https://${host}` : 'http://localhost:3000'
}
