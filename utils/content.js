// Site text and contact details the admin can edit (Settings tab → Site content).
// Each field has a default (the site's original text), so an empty database still works.
// Stored in site_settings under 'content'; pages read it through useContent().
import { createContext, useContext, useEffect, useState } from 'react'

export const CONTENT_SECTIONS = [
    {
        key: 'business', title: 'Contact details',
        help: 'Shown on the Contact page, in the footer and in Google’s business details.',
        fields: [
            { key: 'phone', label: 'Phone number', type: 'phone', max: 30, default: '0963 713 0812', required: true },
            { key: 'whatsapp', label: 'WhatsApp number', type: 'phone', max: 30, default: '', help: 'Leave empty to hide the WhatsApp button.' },
            { key: 'messengerPage', label: 'Facebook page username (for Messenger)', type: 'slug', max: 80, default: 'kerrkerr711', help: 'The part after facebook.com/ in your page link.' },
            { key: 'email', label: 'Email', type: 'email', max: 200, default: '', help: 'Leave empty to hide it.' },
            { key: 'address', label: 'Workshop address', type: 'text', max: 200, default: 'Brgy. Santa Cruz, Ronda, Cebu', required: true },
            { key: 'mapQuery', label: 'Map location', type: 'text', max: 200, default: 'Santa Cruz, Ronda, Cebu, Philippines', help: 'What Google Maps should search for to find you.' },
            { key: 'hours', label: 'Opening hours', type: 'textarea', max: 300, default: '', help: 'e.g. Mon–Sat 8:00 AM – 5:00 PM. Leave empty to hide.' },
            { key: 'facebookUrl', label: 'Facebook page link', type: 'url', max: 300, default: '' },
            { key: 'instagramUrl', label: 'Instagram link', type: 'url', max: 300, default: '' },
            { key: 'tiktokUrl', label: 'TikTok link', type: 'url', max: 300, default: '' }
        ]
    },
    {
        key: 'announcement', title: 'Announcement bar',
        help: 'A strip at the top of every page, e.g. holiday closures or a sale. Leave the text empty to hide it.',
        fields: [
            { key: 'text', label: 'Message', type: 'text', max: 160, default: '' },
            { key: 'link', label: 'Link (optional)', type: 'link', max: 300, default: '', help: 'A page on this site like /products, or a full https:// link.' }
        ]
    },
    {
        key: 'home', title: 'Homepage',
        fields: [
            { key: 'heroTitle', label: 'Headline', type: 'text', max: 80, default: 'Solid wood furniture, handmade in', required: true, legacy: ['Discover innovative ways to'] },
            { key: 'heroHighlight', label: 'Last words of the headline', type: 'text', max: 40, default: 'Cebu', help: 'Shown on a line of their own at the end of the headline, e.g. the place name.', legacy: ['decorate'] },
            { key: 'heroText', label: 'Text under the headline', type: 'textarea', max: 300, default: 'Beds, sofas, dining sets, cabinets and doors, built by our own craftsmen in Ronda and made to order in the size and finish you choose.', legacy: ['We are passionate about creating beautiful spaces that inspire and delight. Shop with us to get amazing offers.'] }
        ]
    },
    {
        key: 'about', title: 'About page',
        fields: [
            { key: 'title', label: 'Headline', type: 'text', max: 80, default: 'Handcrafted furniture from Ronda, Cebu', required: true },
            { key: 'intro', label: 'First paragraph', type: 'textarea', max: 600, default: 'Ka Elton Furniture makes high-quality household furniture by hand in our own workshop in Brgy. Santa Cruz, Ronda. Every bed, door, cabinet and shoe rack is built and finished by our craftsmen, then delivered to your home.' },
            { key: 'intro2', label: 'Second paragraph', type: 'textarea', max: 600, default: 'We also assemble IKEA furniture, so you can enjoy your new pieces quickly and easily.' }
        ]
    },
    {
        key: 'footer', title: 'Footer',
        fields: [
            { key: 'blurb', label: 'About the shop (footer text)', type: 'textarea', max: 400, default: 'Ka Elton Furniture makes solid wood furniture by hand in our own workshop in Ronda, Cebu. We also assemble IKEA furniture, so your new pieces are ready to use quickly.', legacy: ['Ka Elton Furniture specializes in creating high-quality, handcrafted household furniture. We also offer assembly services for IKEA products, ensuring that customers can enjoy their new furniture quickly and easily.'] }
        ]
    }
]

export const DEFAULT_CONTENT = Object.fromEntries(CONTENT_SECTIONS.map(s => [s.key, Object.fromEntries(s.fields.map(f => [f.key, f.default]))]))

// Checks one value; returns { value } or { error }.
const checkField = (f, raw) => {
    const value = String(raw ?? '').replace(f.type === 'textarea' ? /[^\S\n]+/g : /\s+/g, ' ').trim().slice(0, f.max)
    if (!value) return f.required ? { error: `${f.label} can’t be empty` } : { value: '' }
    if (f.type === 'phone' && !/^\+?[0-9][0-9\s()-]{6,}$/.test(value)) return { error: `${f.label}: use numbers only, e.g. 0917 123 4567` }
    if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { error: `${f.label}: enter a valid email` }
    if (f.type === 'url' && !/^https:\/\/[^\s]+\.[^\s]+$/.test(value)) return { error: `${f.label}: enter a full link starting with https://` }
    if (f.type === 'link' && !/^(\/[^\s]*|https:\/\/[^\s]+\.[^\s]+)$/.test(value)) return { error: `${f.label}: use a page like /products or a link starting with https://` }
    if (f.type === 'slug' && !/^[A-Za-z0-9.]{3,80}$/.test(value)) return { error: `${f.label}: letters, numbers and dots only` }
    return { value }
}

// Cleans submitted content. strict: report the first problem; otherwise bad values fall back to defaults.
export const cleanContent = (raw, { strict = false } = {}) => {
    const out = {}
    for (const s of CONTENT_SECTIONS) {
        out[s.key] = {}
        for (const f of s.fields) {
            const given = raw?.[s.key]?.[f.key]
            // undefined, or a saved copy of an earlier default wording: use today's default
            if (given === undefined || f.legacy?.includes(String(given).trim())) { out[s.key][f.key] = f.default; continue }
            const r = checkField(f, given)
            if (r.error) {
                if (strict) return { error: r.error }
                out[s.key][f.key] = f.default
            } else out[s.key][f.key] = r.value
        }
    }
    return strict ? { content: out } : out
}

// Links and formats built from the contact details.
const digits = (p) => String(p || '').replace(/[^\d+]/g, '')
const intl = (p) => {
    const d = digits(p)
    if (d.startsWith('+')) return d
    if (/^0\d{10}$/.test(d)) return `+63${d.slice(1)}`
    if (/^63\d{10}$/.test(d)) return `+${d}`
    return d
}
export const contactLinks = (content) => {
    const b = { ...DEFAULT_CONTENT.business, ...(content?.business || {}) }
    const map = b.mapQuery || b.address
    return {
        ...b,
        tel: `tel:${digits(b.phone)}`,
        sms: `sms:${digits(b.phone)}`,
        phoneIntl: intl(b.phone),
        whatsappLink: b.whatsapp ? `https://wa.me/${intl(b.whatsapp).replace('+', '')}` : '',
        messengerLink: `https://m.me/${b.messengerPage || DEFAULT_CONTENT.business.messengerPage}`,
        mapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(map)}`,
        mapsEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(map)}&z=14&output=embed`
    }
}

// Merges stored content over the defaults, section by section.
export const withDefaults = (content) => Object.fromEntries(
    CONTENT_SECTIONS.map(s => [s.key, { ...DEFAULT_CONTENT[s.key], ...(content?.[s.key] || {}) }]))

// Pages that load content on the server pass it as pageProps.content; _app puts it here
// so the footer and other shared parts render with it right away.
export const ContentContext = createContext(null)

let cached = null
let pending = null
export const fetchSiteSettings = () => {
    if (!pending) {
        pending = fetch('/api/settings')
            .then(r => (r.ok ? r.json() : Promise.reject(new Error('settings'))))
            .then(s => (cached = s))
            .catch(() => { pending = null; return null })
    }
    return pending
}
export const refreshSiteSettings = () => { cached = null; pending = null; return fetchSiteSettings() }

// The current site content (always complete: missing fields use the defaults).
export const useContent = () => {
    const fromServer = useContext(ContentContext)
    const [content, setContent] = useState(() => withDefaults(fromServer || cached?.content))
    useEffect(() => {
        let alive = true
        fetchSiteSettings().then(s => { if (alive && s?.content) setContent(withDefaults(s.content)) })
        return () => { alive = false }
    }, [])
    return content
}
