// Delivery fee rules, set by the admin (Settings tab) and used in the cart, checkout,
// the order total (always recalculated on the server) and the delivery pop-up.
//   fee       - flat fee in pesos per order; 0 means delivery is always free
//   freeOver  - optional: orders of at least this amount (items only) deliver free
//   freeAreas - optional: towns that always get free delivery, matched against the
//               city/town the customer types at checkout (e.g. "Ronda" or "Ronda, Cebu")
import { useEffect, useState } from 'react'
import { fetchSiteSettings, refreshSiteSettings } from './content'

export const DEFAULT_DELIVERY = { fee: 500, freeOver: null, freeAreas: [] }

const money = (v) => {
    const n = Math.round(Number(v))
    return Number.isFinite(n) && n >= 0 ? Math.min(n, 10000000) : null
}

// Lowercase words only, so "MoalBoal", "Moalboal, Cebu" and "moal-boal" compare alike.
const words = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim()
const squash = (s) => words(s).replace(/ /g, '')

// Cleans a list of town names (array, or text separated by commas or new lines).
export const cleanAreas = (raw) => {
    const list = Array.isArray(raw) ? raw : String(raw || '').split(/[,\n;]+/)
    const out = []
    for (const item of list) {
        const name = String(item || '').replace(/\s+/g, ' ').trim().slice(0, 60)
        if (name && words(name) && !out.some(a => squash(a) === squash(name))) out.push(name)
    }
    return out.slice(0, 50)
}

// Cleans admin input (or a stored value) into { fee, freeOver, freeAreas }.
export const cleanDelivery = (raw) => {
    const fee = money(raw?.fee)
    const freeOver = raw?.freeOver === '' || raw?.freeOver == null ? null : money(raw.freeOver)
    return {
        fee: fee ?? DEFAULT_DELIVERY.fee,
        freeOver: fee === 0 || !freeOver ? null : freeOver,
        freeAreas: fee === 0 ? [] : cleanAreas(raw?.freeAreas)
    }
}

// The free-delivery town the customer's city/town falls in, or null. Matches the whole
// town name as words anywhere in what they typed ("Poblacion, Ronda" → Ronda), and also
// ignores spaces/dashes ("Moal Boal" → Moalboal).
export const freeAreaFor = (city, delivery) => {
    const typed = words(city).split(' ').filter(Boolean)
    if (!typed.length) return null
    // Every run of consecutive words, with the spaces taken out: "moal boal cebu" →
    // moal, moalboal, moalboalcebu, boal, boalcebu, cebu.
    const runs = new Set()
    for (let i = 0; i < typed.length; i++)
        for (let j = i + 1; j <= Math.min(typed.length, i + 4); j++) runs.add(typed.slice(i, j).join(''))
    return cleanDelivery(delivery).freeAreas.find(a => runs.has(squash(a))) || null
}

// The fee for an order. city is the customer's city/town (unknown in the cart: pass '').
export const deliveryFee = (subtotal, delivery, city = '') => {
    const d = cleanDelivery(delivery)
    if (d.fee === 0) return 0
    if (d.freeOver && Number(subtotal) >= d.freeOver) return 0
    if (freeAreaFor(city, d)) return 0
    return d.fee
}

const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(n || 0)}`

// "Barili, Dumanjug and Ronda"
export const listAreas = (areas) =>
    areas.length <= 1 ? areas.join('') : `${areas.slice(0, -1).join(', ')} and ${areas[areas.length - 1]}`

// The pop-up's message, or null when there is no free delivery to announce.
// sub is the short line painted under "Free Delivery" on the truck.
export const deliveryPromo = (delivery) => {
    const d = cleanDelivery(delivery)
    if (d.fee === 0) return { title: 'Free Delivery', text: 'Enjoy free delivery on every furniture order.', sub: 'on every furniture order' }
    const areas = d.freeAreas.length ? listAreas(d.freeAreas) : ''
    if (areas && d.freeOver) return {
        title: 'Free Delivery',
        text: `Enjoy free delivery to ${areas}, and anywhere on orders of ${peso(d.freeOver)} or more.`,
        sub: `to ${areas}`
    }
    if (areas) return { title: 'Free Delivery', text: `Enjoy free delivery to ${areas}.`, sub: `to ${areas}` }
    if (d.freeOver) return { title: 'Free Delivery', text: `Enjoy free delivery on orders of ${peso(d.freeOver)} or more.`, sub: `on orders of ${peso(d.freeOver)} or more` }
    return null
}

// "Free" or the fee, for the cart and checkout summary.
export const feeLabel = (fee) => (fee === 0 ? 'Free' : peso(fee))

// The current delivery settings in the browser; null until loaded.
export const useDelivery = () => {
    const [delivery, setDelivery] = useState(null)
    useEffect(() => {
        let alive = true
        fetchSiteSettings().then(s => { if (alive && s) setDelivery(cleanDelivery(s.delivery)) })
        return () => { alive = false }
    }, [])
    return delivery
}

// After the admin saves new settings.
export const refreshDelivery = () => refreshSiteSettings()
