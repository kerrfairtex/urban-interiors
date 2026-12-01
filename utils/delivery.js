// Delivery fee rules, set by the admin (Settings tab) and used in the cart, checkout,
// the order total (always recalculated on the server) and the delivery pop-up.
//   fee      - flat fee in pesos per order; 0 means delivery is always free
//   freeOver - optional: orders of at least this amount (items only) deliver free
import { useEffect, useState } from 'react'

export const DEFAULT_DELIVERY = { fee: 500, freeOver: null }

const money = (v) => {
    const n = Math.round(Number(v))
    return Number.isFinite(n) && n >= 0 ? Math.min(n, 10000000) : null
}

// Cleans admin input (or a stored value) into { fee, freeOver }.
export const cleanDelivery = (raw) => {
    const fee = money(raw?.fee)
    const freeOver = raw?.freeOver === '' || raw?.freeOver == null ? null : money(raw.freeOver)
    return {
        fee: fee ?? DEFAULT_DELIVERY.fee,
        freeOver: fee === 0 || !freeOver ? null : freeOver
    }
}

export const deliveryFee = (subtotal, delivery) => {
    const d = cleanDelivery(delivery)
    if (d.fee === 0) return 0
    if (d.freeOver && Number(subtotal) >= d.freeOver) return 0
    return d.fee
}

const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(n || 0)}`

// The pop-up's message, or null when there is no free delivery to announce.
export const deliveryPromo = (delivery) => {
    const d = cleanDelivery(delivery)
    if (d.fee === 0) return { title: 'Free Delivery', text: 'Enjoy free delivery on every furniture order.' }
    if (d.freeOver) return { title: 'Free Delivery', text: `Enjoy free delivery on orders of ${peso(d.freeOver)} or more.` }
    return null
}

// "Free" or the fee, for the cart and checkout summary.
export const feeLabel = (fee) => (fee === 0 ? 'Free' : peso(fee))

let cached = null
let pending = null
const fetchDelivery = () => {
    if (!pending) {
        pending = fetch('/api/settings')
            .then(r => (r.ok ? r.json() : Promise.reject(new Error('settings'))))
            .then(s => (cached = cleanDelivery(s.delivery)))
            .catch(() => { pending = null; return null })
    }
    return pending
}

// The current delivery settings in the browser; null until loaded.
export const useDelivery = () => {
    const [delivery, setDelivery] = useState(cached)
    useEffect(() => {
        let alive = true
        if (!cached) fetchDelivery().then(d => { if (alive && d) setDelivery(d) })
        return () => { alive = false }
    }, [])
    return delivery
}

// After the admin saves new settings.
export const refreshDelivery = () => {
    cached = null
    pending = null
    return fetchDelivery()
}
