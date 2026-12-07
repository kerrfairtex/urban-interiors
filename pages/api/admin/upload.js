// Gives admins a one-time URL to upload a product photo straight to Supabase Storage.
import { getUser, withErrors } from '../../../lib/auth'
import { signImageUpload } from '../../../lib/storage'

export default withErrors(async (req, res) => {
    if (req.method !== 'POST') return res.status(405).end()
    const user = await getUser(req)
    if (!user?.is_admin) return res.status(403).json({ error: 'Admins only.' })
    try {
        const { folder, name, type, size } = req.body || {}
        return res.status(200).json(await signImageUpload({ folder, name, type, size: Number(size) }))
    } catch (e) {
        return res.status(400).json({ error: e.message })
    }
})
