// The photos on the About page, which admins can swap (admin → Settings → About page photos).
// Each slot falls back to its original workshop photo until a new one is chosen.
export const ABOUT_PHOTO_SLOTS = [
    { key: 'introLeft', label: 'Top, left', url: '/ka-elton/ka-elton-22.jpg', alt: 'Craftsman varnishing a wooden bed with a panelled headboard' },
    { key: 'introRight', label: 'Top, right', url: '/ka-elton/ka-elton-21.jpg', alt: 'Curved wooden bedside cabinet with open shelves beside a matching side table' },
    { key: 'step1', label: 'Step 1 · Solid timber', url: '/ka-elton/ka-elton-14.jpg', alt: 'Stacks of timber in the open-air workshop' },
    { key: 'step2', label: 'Step 2 · Cut and planed', url: '/ka-elton/ka-elton-11.jpg', alt: 'Craftsmen planing timber boards in the workshop' },
    { key: 'step3', label: 'Step 3 · Built and fitted', url: '/ka-elton/ka-elton-05.jpg', alt: 'Craftsman fitting a wooden door with decorative inlay' },
    { key: 'step4', label: 'Step 4 · Finished', url: '/ka-elton/ka-elton-08.jpg', alt: 'Craftsman spray-varnishing a wooden door' },
    { key: 'delivery', label: 'Ordering and delivery', url: '/ka-elton/ka-elton-24.jpg', alt: 'Finished wooden bed frames lined up outside the workshop' }
]

// A Supabase Storage upload, an older Vercel Blob upload, or one of the original workshop photos.
const allowedUrl = (u) =>
    (/^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/product-images\/products\/[^\s"'<>]+$/i.test(u) && !u.includes('..')) ||
    /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[^\s"'<>]+$/i.test(u) || /^\/ka-elton\/ka-elton-\d{2}\.jpg$/.test(u)

// { slotKey: { url, alt } } with only known slots and allowed photo addresses.
export const cleanAboutPhotos = (raw) => {
    const out = {}
    if (!raw || typeof raw !== 'object') return out
    for (const slot of ABOUT_PHOTO_SLOTS) {
        const v = raw[slot.key]
        const url = String(v?.url || '').trim()
        if (!url || !allowedUrl(url) || url === slot.url) continue
        out[slot.key] = { url, alt: String(v?.alt || '').trim().replace(/\s+/g, ' ').slice(0, 200) }
    }
    return out
}

// The photo each slot shows: the chosen one, or the original.
export const aboutPhoto = (photos, key) => {
    const slot = ABOUT_PHOTO_SLOTS.find(s => s.key === key)
    const chosen = photos?.[key]
    return chosen ? { url: chosen.url, alt: chosen.alt || slot.alt } : { url: slot.url, alt: slot.alt }
}
