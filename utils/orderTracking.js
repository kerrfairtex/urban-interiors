// Shared by the API and the pages: order statuses, the steps shown on the tracking
// timeline, and the short order reference customers type in (e.g. KE-7F3K9QX2).

// The order an order normally moves through. 'Cancelled' can be set at any point.
export const ORDER_STEPS = [
    { status: 'Pending', label: 'Order placed', hint: 'We received your order and will contact you to confirm.' },
    { status: 'In progress', label: 'Being made', hint: 'Your furniture is being built and finished in our workshop.' },
    { status: 'In transit', label: 'On the way', hint: 'Your order is out for delivery.' },
    { status: 'Delivered', label: 'Delivered', hint: 'Your order has been delivered. Enjoy!' }
]
export const CANCELLED = 'Cancelled'
export const ORDER_STATUSES = [...ORDER_STEPS.map(s => s.status), CANCELLED]

// Customers can cancel on their own only before the shop starts making the order.
export const CUSTOMER_CANCELLABLE = ['Pending']
export const CANCEL_REASONS = [
    'I changed my mind',
    'I ordered by mistake',
    'I want to change the size, finish or items',
    'It takes too long',
    'I found it elsewhere',
    'Other reason'
]

// No 0/O, 1/I/L so the code is easy to read aloud and type.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

export const makeOrderRef = (randomBytes, prefix = 'KE') => {
    const bytes = randomBytes(8)
    let out = ''
    for (const b of bytes) out += ALPHABET[b % ALPHABET.length]
    return `${prefix}-${out}`
}

// Accepts "ke 7f3k9qx2", "7F3K9QX2", "#KE-7F3K9QX2" and returns "KE-7F3K9QX2".
export const normalizeOrderRef = (input) => {
    const raw = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^KE/, '')
    return raw ? `KE-${raw}` : ''
}

export const formatDate = (d, withTime = false) => {
    if (!d) return ''
    const date = new Date(d)
    return date.toLocaleDateString('en-PH', {
        month: 'short', day: 'numeric', year: 'numeric',
        ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {})
    })
}
