// Browser only: uploads a photo straight to Supabase Storage. The server only signs
// the upload (admins only), so large photos skip the serverless request-size limit.
// Returns the photo's public URL.
export const uploadImage = async (file, folder) => {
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
    if (!put.ok) throw new Error(`Upload of ${file.name} failed (${put.status}). Try again.`)
    return signed.publicUrl
}
