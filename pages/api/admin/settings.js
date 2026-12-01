import { db } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { getDelivery, setSetting } from '../../../lib/settings'
import { cleanDelivery } from '../../../utils/delivery'

// Admin: read and change shop settings.
export default withUser(async (req, res) => {
    const sql = await db()
    if (req.method === 'GET') return res.status(200).json({ delivery: await getDelivery(sql) })

    if (req.method === 'PATCH') {
        const raw = req.body?.delivery
        const fee = Number(raw?.fee)
        if (!Number.isFinite(fee) || fee < 0) return res.status(400).json({ error: 'Enter a delivery fee of 0 or more' })
        if (raw.freeOver !== '' && raw.freeOver != null && !(Number(raw.freeOver) > 0))
            return res.status(400).json({ error: 'Enter an order amount above 0, or leave it empty' })
        const delivery = cleanDelivery(raw)
        await setSetting(sql, 'delivery', delivery)
        return res.status(200).json({ delivery })
    }
    return res.status(405).end()
}, { admin: true })
