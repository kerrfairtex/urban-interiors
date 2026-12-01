import { db } from '../../lib/db'
import { withErrors } from '../../lib/auth'
import { getDelivery } from '../../lib/settings'

// Public: the settings the shop pages need (delivery fee rules).
export default withErrors(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const sql = await db()
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300')
    return res.status(200).json({ delivery: await getDelivery(sql) })
})
