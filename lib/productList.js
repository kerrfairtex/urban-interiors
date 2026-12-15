// Server-only: one page of the shop's product list. Used by /api/products (the browser's
// "Load more" and filters) and by the category pages built ahead of time, so both list
// the same products in the same order.
import { toProduct } from './db'

export const PAGE_SIZE = 20

// Newest first (cheapest first when filtering by price); `total` counts all matches.
export const listProducts = async (sql, { category = null, subcategory = null, color = null, minPrice = null, maxPrice = null, offset = 0 } = {}) => {
    const byPrice = minPrice !== null || maxPrice !== null
    const rows = await sql`
        SELECT *, COUNT(*) OVER () AS total_count FROM products
        WHERE NOT hidden
          AND (${category}::text IS NULL OR category = ${category})
          AND (${subcategory}::text IS NULL OR ${subcategory} = ANY(subcategory))
          AND (${color}::text IS NULL OR ${color} = ANY(color))
          AND (${minPrice}::numeric IS NULL OR product_price >= ${minPrice})
          AND (${maxPrice}::numeric IS NULL OR product_price <= ${maxPrice})
        ORDER BY
          CASE WHEN ${byPrice}::boolean THEN product_price END ASC,
          created_at DESC, id DESC
        LIMIT ${PAGE_SIZE + 1} OFFSET ${offset}`

    const products = rows.slice(0, PAGE_SIZE).map(toProduct)
    // Every matching product, not just this page (0 when past the end, since no row is returned).
    const total = rows.length ? Number(rows[0].total_count) : offset
    return {
        products,
        total,
        nextOffset: offset + products.length,
        endOfData: rows.length <= PAGE_SIZE
    }
}
