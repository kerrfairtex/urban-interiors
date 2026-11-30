// Browser only: uploads an image straight to Vercel Blob (the server just signs the
// upload for admins), so large photos skip the serverless request-size limit.
import { upload } from '@vercel/blob/client'

export const uploadImage = async (file, folder) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const blob = await upload(`products/${folder}/${safeName}`, file, {
        access: 'public',
        handleUploadUrl: '/api/admin/upload'
    })
    return blob.url
}
