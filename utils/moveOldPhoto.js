// Browser only: helpers for moving photos uploaded before 2026-12-07 off Vercel Blob,
// where most are full-size camera files, to Supabase Storage as smaller copies.
import { uploadImage } from './uploadImage'

export const isOldBlobPhoto = (url) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url || '')

// Downloads the Blob photo, shrinks it and uploads it (uploadImage does both).
// Returns the new public URL. The Blob original is left in place as a backup.
export const copyToSupabase = async (url, folder) => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`download failed (${res.status})`)
    const blob = await res.blob()
    const name = decodeURIComponent(url.split('/').pop().split('?')[0]) || 'photo.jpg'
    return uploadImage(new File([blob], name, { type: blob.type || 'image/jpeg' }), folder)
}
