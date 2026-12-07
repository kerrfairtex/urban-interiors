// Server-only: product photos in Supabase Storage (public bucket "product-images").
// Admins get a one-time signed upload URL; the browser sends the file straight to
// Supabase, so large photos skip the serverless request-size limit.
import crypto from 'crypto'

export const BUCKET = 'product-images'
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
export const MAX_IMAGE_BYTES = 15 * 1024 * 1024

// Trimmed: the env value once ended in a line break, which ended up inside saved URLs.
const projectUrl = () => (process.env.SUPABASE_PROJECT_URL || '').trim().replace(/\/$/, '')

// True for a photo this site stored: a Supabase Storage upload (since 2026-12-07) or an
// older Vercel Blob upload. Admin APIs only save photo URLs that pass this check.
export const isStoredImage = (u) => {
    if (typeof u !== 'string') return false
    if (/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(u)) return true
    const base = projectUrl()
    u = u.replace(/\s+/g, '')
    return !!base && u.startsWith(`${base}/storage/v1/object/public/${BUCKET}/products/`) && !u.includes('..')
}

const config = () => {
    const base = projectUrl()
    const key = process.env.SUPABASE_SECRET_API_KEY || process.env.SUPABASE_SERVICE_ROLE_API_KEY
    if (!base || !key) throw new Error('Photo storage is not set up (SUPABASE_PROJECT_URL / SUPABASE_SECRET_API_KEY missing).')
    return { base, key }
}

// "categories/bed" + "My Photo (1).JPG" -> "products/categories/bed/3f9c…-My-Photo-1-.JPG"
const objectPath = (folder, name) => {
    const clean = (v) => String(v || '').replace(/[^a-zA-Z0-9._/-]/g, '-').replace(/\.{2,}/g, '.').replace(/^\/+|\/+$/g, '')
    const file = clean(name).split('/').pop().slice(-80) || 'photo'
    return `products/${clean(folder) || 'misc'}/${crypto.randomBytes(6).toString('hex')}-${file}`
}

export const signImageUpload = async ({ folder, name, type, size }) => {
    if (!IMAGE_TYPES.includes(type)) throw new Error('Use a JPG, PNG, WebP, GIF or AVIF photo.')
    if (!(size > 0) || size > MAX_IMAGE_BYTES) throw new Error('Photos can be up to 15 MB.')
    const { base, key } = config()
    const path = objectPath(folder, name)
    const res = await fetch(`${base}/storage/v1/object/upload/sign/${BUCKET}/${path}`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: '{}'
    })
    if (!res.ok) throw new Error(`Couldn’t prepare the upload (storage replied ${res.status}).`)
    const { url } = await res.json()
    return {
        uploadUrl: `${base}/storage/v1${url}`,
        publicUrl: `${base}/storage/v1/object/public/${BUCKET}/${path}`
    }
}
