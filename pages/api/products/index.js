import { db, isUuid, toProduct } from '../../../lib/db'
import { withErrors } from '../../../lib/auth'
import { listProducts } from '../../../lib/productList'

// GET /api/products?category=&subcategory=&color=&minPrice=&maxPrice=&offset=
// Newest first (cheapest first when filtering by price); `total` counts all matches.
// GET /api/products?ids=a,b,c
export default withErrors(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const sql = await db()
    const q = req.query

    if (q.ids !== undefined) {
        const ids = String(q.ids).split(',').filter(isUuid)
        if (!ids.length) return res.status(200).json({ products: [] })
        const rows = await sql`SELECT * FROM products WHERE id = ANY(${ids}::uuid[]) AND NOT hidden`
        return res.status(200).json({ products: rows.map(toProduct) })
    }

    return res.status(200).json(await listProducts(sql, {
        category: q.category ? String(q.category) : null,
        subcategory: q.subcategory ? String(q.subcategory) : null,
        color: q.color ? String(q.color) : null,
        minPrice: q.minPrice !== undefined && q.minPrice !== '' ? Number(q.minPrice) : null,
        maxPrice: q.maxPrice !== undefined && q.maxPrice !== '' ? Number(q.maxPrice) : null,
        offset: Math.max(0, Math.floor(Number(q.offset) || 0))
    }))
})
