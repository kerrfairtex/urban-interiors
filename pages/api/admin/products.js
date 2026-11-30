import { db, isUuid, toProduct } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { AddProductValidation } from '../../../utils/validate'
import { sanitizeDetails } from '../../../utils/productOptions'

const isBlobImage = (u) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(u)
const SUBCATEGORIES = ['trending', 'featured', 'on sale', 'new arrival', 'none']

const strings = (v, max = 40) => (Array.isArray(v) ? v : []).slice(0, max).map(s => String(s).trim()).filter(Boolean)

// Every image already on the product (photos and view photos), so an edit can keep them
// even when they are site files like /products/sofa-01.jpg rather than Blob uploads.
const imagesOf = (row) => new Set([...(row?.images || []), ...Object.values(row?.details?.views || {})])

// Reads and checks a product from the request body. Returns { product } or { error }.
const readProduct = (p, existingRow, categorySlugs) => {
    const existing = imagesOf(existingRow)
    const allowImage = (u) => typeof u === 'string' && (isBlobImage(u) || existing.has(u))
    const colorNames = strings(p.color, 12).map(s => s.slice(0, 40))
    const colorValues = (Array.isArray(p.colorValue) ? p.colorValue : []).slice(0, colorNames.length)
        .map(v => (/^#[0-9a-f]{6}$/i.test(v) ? v : '#C8955C'))
    while (colorValues.length < colorNames.length) colorValues.push('#C8955C')
    const product = {
        productName: String(p.productName || '').trim().slice(0, 120),
        productPrice: Math.round(Number(p.productPrice)),
        category: String(p.category || ''),
        subcategory: strings(p.subcategory).filter(s => SUBCATEGORIES.includes(s)),
        color: colorNames,
        colorValue: colorValues,
        width: Number(p.width),
        length: Number(p.length),
        height: Number(p.height),
        images: [...new Set(strings(p.images, 12).filter(allowImage))],
        details: sanitizeDetails(p.details, allowImage),
        desc: String(p.desc || '').trim().slice(0, 4000),
        hidden: !!p.hidden
    }
    const errors = AddProductValidation(product.productName, product.productPrice, product.category,
        product.subcategory, product.color, product.width, product.length, product.height,
        product.images, product.desc)
    if (!categorySlugs.includes(product.category)) errors.category = 'Choose a category'
    if (!Number.isFinite(product.productPrice)) errors.productPrice = 'Enter a price'
    if (!product.images.length) errors.image = 'Please add at least one photo'
    const first = Object.values(errors)[0]
    return first ? { error: first } : { product }
}

export default withUser(async (req, res) => {
    const sql = await db()

    // Every product, hidden ones included, newest changes first.
    if (req.method === 'GET') {
        const rows = await sql`SELECT * FROM products ORDER BY COALESCE(updated_at, created_at) DESC`
        return res.status(200).json({ products: rows.map(toProduct) })
    }

    if (req.method === 'POST') {
        const { product, error } = readProduct(req.body || {}, null, (await sql`SELECT slug FROM categories`).map(c => c.slug))
        if (error) return res.status(400).json({ error })
        const rows = await sql`
            INSERT INTO products (product_name, product_price, category, subcategory, color, color_value,
                                  width, length, height, images, description, details, hidden)
            VALUES (${product.productName}, ${product.productPrice}, ${product.category},
                    ${product.subcategory}, ${product.color}, ${product.colorValue},
                    ${product.width}, ${product.length}, ${product.height},
                    ${product.images}, ${product.desc}, ${JSON.stringify(product.details)}::jsonb, ${product.hidden})
            RETURNING *`
        return res.status(201).json({ product: toProduct(rows[0]) })
    }

    const categorySlugs = (await sql`SELECT slug FROM categories`).map(c => c.slug)
    const id = req.body?.id
    if (!isUuid(id)) return res.status(400).json({ error: 'Invalid product' })

    if (req.method === 'PATCH') {
        // Just showing or hiding a product.
        if (Object.keys(req.body).every(k => k === 'id' || k === 'hidden')) {
            const rows = await sql`UPDATE products SET hidden = ${!!req.body.hidden}, updated_at = now()
                                   WHERE id = ${id} RETURNING *`
            if (!rows.length) return res.status(404).json({ error: 'Product not found' })
            return res.status(200).json({ product: toProduct(rows[0]) })
        }
        // A full edit. Existing orders keep the price they were placed at; carts reprice automatically.
        const current = await sql`SELECT * FROM products WHERE id = ${id}`
        if (!current.length) return res.status(404).json({ error: 'Product not found' })
        const { product, error } = readProduct(req.body, current[0], categorySlugs)
        if (error) return res.status(400).json({ error })
        const rows = await sql`
            UPDATE products SET
                product_name = ${product.productName}, product_price = ${product.productPrice},
                category = ${product.category}, subcategory = ${product.subcategory},
                color = ${product.color}, color_value = ${product.colorValue},
                width = ${product.width}, length = ${product.length}, height = ${product.height},
                images = ${product.images}, description = ${product.desc},
                details = ${JSON.stringify(product.details)}::jsonb, hidden = ${product.hidden},
                updated_at = now()
            WHERE id = ${id}
            RETURNING *`
        return res.status(200).json({ product: toProduct(rows[0]) })
    }

    // Removes the product for good. Past orders keep their own copy of the item;
    // inquiries keep the product name. Uploaded photos stay in Blob storage.
    if (req.method === 'DELETE') {
        const rows = await sql`DELETE FROM products WHERE id = ${id} RETURNING id`
        if (!rows.length) return res.status(404).json({ error: 'Product not found' })
        return res.status(200).json({ ok: true })
    }

    return res.status(405).end()
}, { admin: true })
