// Sending a visitor to sign up or log in, and back to where they were afterwards.
// `next` is the page to return to; `reason` says why they were sent (see AUTH_REASONS).

// Only pages on this site, never the sign-in pages themselves (avoids loops and
// redirects to other websites, e.g. "//evil.example").
export const safeNext = (value) => {
    const next = Array.isArray(value) ? value[0] : value
    if (typeof next !== 'string' || !next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return null
    // Browsers drop tabs/newlines and treat "\" like "/" when reading an address, so
    // "/<tab>/evil.example" would become "//evil.example". Parse it the same way the
    // browser does and only keep it if it stays on this site.
    let url
    try { url = new URL(next, 'http://same.site') } catch { return null }
    if (url.origin !== 'http://same.site') return null
    const clean = url.pathname + url.search + url.hash
    if (clean.startsWith('//') || /^\/(login|signup)(\/|\?|$)/.test(clean)) return null
    return clean
}

// Why the visitor is asked to sign in, shown above the form.
export const AUTH_REASONS = {
    cart: 'to add pieces to your cart and order',
    wishlist: 'to save pieces to your wishlist',
    checkout: 'to check out',
    account: 'to see your orders and wishlist'
}

export const authReason = (value) => AUTH_REASONS[Array.isArray(value) ? value[0] : value] || null

// "/signup?next=%2Fbed%2F123&reason=cart"
export const authHref = (page, { next, reason } = {}) => {
    const q = new URLSearchParams()
    const back = safeNext(next)
    if (back) q.set('next', back)
    if (reason && AUTH_REASONS[reason]) q.set('reason', reason)
    const s = q.toString()
    return `/${page}${s ? `?${s}` : ''}`
}
