// Browser only: uploads a photo straight to Supabase Storage. The server only signs
// the upload (admins only), so large photos skip the serverless request-size limit.
// Returns the photo's public URL.

// Photos are served as they are (no image optimizer), so big camera photos are shrunk
// here first: longest side at most MAX_SIDE pixels, re-encoded at QUALITY.
const MAX_SIDE = 1600
const QUALITY = 0.82
const SKIP_BELOW_BYTES = 300 * 1024

const decode = async (file) => {
    // createImageBitmap applies the camera's EXIF rotation, so phone photos stay upright.
    if (typeof createImageBitmap === 'function') {
        try { return await createImageBitmap(file, { imageOrientation: 'from-image' }) } catch { /* fall back */ }
    }
    const url = URL.createObjectURL(file)
    try {
        const img = new Image()
        img.src = url
        await img.decode()
        return img
    } finally {
        URL.revokeObjectURL(url)
    }
}

const toBlob = (canvas, type) => new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY))

// Returns a smaller File, or the original when shrinking wouldn't help or isn't possible.
export const shrinkImage = async (file) => {
    // GIFs may be animated; a canvas would keep only the first frame.
    if (!file?.type?.startsWith('image/') || file.type === 'image/gif') return file
    try {
        const img = await decode(file)
        const width = img.width
        const height = img.height
        const scale = Math.min(1, MAX_SIDE / Math.max(width, height))
        if (scale === 1 && file.size < SKIP_BELOW_BYTES) {
            img.close?.()
            return file
        }

        const canvas = document.createElement('canvas')
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
        const ctx = canvas.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        img.close?.()

        // PNG/WebP may have see-through parts, which JPEG can't keep: use WebP for those.
        const keepAlpha = file.type === 'image/png' || file.type === 'image/webp'
        let type = keepAlpha ? 'image/webp' : 'image/jpeg'
        let blob = await toBlob(canvas, type)
        if (!blob || blob.type !== type) { // browser can't write WebP
            type = keepAlpha ? 'image/png' : 'image/jpeg'
            blob = await toBlob(canvas, type)
        }
        if (!blob || blob.size >= file.size) return file

        const ext = type === 'image/jpeg' ? 'jpg' : type.split('/')[1]
        const name = `${file.name.replace(/\.[^.]+$/, '') || 'photo'}.${ext}`
        return new File([blob], name, { type, lastModified: Date.now() })
    } catch {
        return file // couldn't read it here; upload as is and let the server check it
    }
}

export const uploadImage = async (original, folder) => {
    const file = await shrinkImage(original)
    const signRes = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ folder, name: file.name, type: file.type, size: file.size })
    })
    const signed = await signRes.json().catch(() => ({}))
    if (!signRes.ok) throw new Error(signed.error || `Upload failed (${signRes.status})`)

    const put = await fetch(signed.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type, 'x-upsert': 'false' },
        body: file
    })
    if (!put.ok) throw new Error(`Upload of ${original.name} failed (${put.status}). Try again.`)
    return signed.publicUrl
}
