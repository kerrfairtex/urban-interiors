// Browser only: helpers for moving photos that aren't in Supabase Storage yet into it:
// photos uploaded before 2026-12-07 to Vercel Blob (mostly full-size camera files) and the
// Ka Elton photo album, which shipped with the site as files under /products/ka-elton-album/.
import { uploadImage } from './uploadImage'

const isOldBlobPhoto = (url) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url || '')
const isAlbumFile = (url) => /^\/products\/ka-elton-album\/[^/]+$/.test(url || '')
export const isPhotoToMove = (url) => isOldBlobPhoto(url) || isAlbumFile(url)

// Downloads the photo, shrinks it if it's large and uploads it (uploadImage does both).
// Returns the new public URL. The original is left in place as a backup.
export const copyToSupabase = async (url, folder) => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`download failed (${res.status})`)
    const blob = await res.blob()
    const name = decodeURIComponent(url.split('/').pop().split('?')[0]) || 'photo.jpg'
    return uploadImage(new File([blob], name, { type: blob.type || 'image/jpeg' }), folder)
}
