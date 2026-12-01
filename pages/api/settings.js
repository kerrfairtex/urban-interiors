import { db } from '../../lib/db'
import { withErrors } from '../../lib/auth'
import { getContent, getDelivery } from '../../lib/settings'

// Public: the settings the shop pages need (delivery fee rules and site content).
export default withErrors(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const sql = await db()
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300')
    const [delivery, content] = await Promise.all([getDelivery(sql), getContent(sql)])
    return res.status(200).json({ delivery, content })
})
