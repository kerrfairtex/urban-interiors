import { db } from '../../lib/db'
import { withErrors } from '../../lib/auth'

// The shop's visible categories in display order.
export default withErrors(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const sql = await db()
    const rows = await sql`SELECT slug, title, image FROM categories WHERE NOT hidden ORDER BY position, title`
    // Short shared cache: admin changes show up within a minute.
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
    return res.status(200).json({ categories: rows })
})
