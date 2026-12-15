import { db } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { isStoredImage } from '../../../lib/storage'
import { refreshPages } from '../../../lib/refreshPages'
import { RESERVED_SLUGS, slugify } from '../../../utils/categories'


const list = (sql) => sql`
    SELECT c.slug, c.title, c.image, c.position, c.hidden,
           count(p.id)::int AS products,
           count(p.id) FILTER (WHERE NOT p.hidden)::int AS shown
    FROM categories c LEFT JOIN products p ON p.category = c.slug
    GROUP BY c.slug ORDER BY c.position, c.title`

const cleanTitle = (t) => String(t || '').trim().replace(/\s+/g, ' ').slice(0, 60)

// Admin: every category (hidden too) with product counts; add, rename, cover photo,
// show/hide, reorder and delete. The slug never changes once created.
export default withUser(async (req, res) => {
    const sql = await db()
    const b = req.body || {}

    if (req.method === 'GET') return res.status(200).json({ categories: await list(sql) })

    if (req.method === 'POST') {
        const title = cleanTitle(b.title)
        if (title.length < 2) return res.status(400).json({ error: 'Enter a category name' })
        const slug = slugify(b.slug || title)
        if (!slug) return res.status(400).json({ error: 'Use letters or numbers in the name' })
        if (RESERVED_SLUGS.includes(slug))
            return res.status(400).json({ error: `"${slug}" is already used by a page on the site. Try another name.` })
        const image = typeof b.image === 'string' && isStoredImage(b.image) ? b.image : null
        const rows = await sql`
            INSERT INTO categories (slug, title, image, position)
            VALUES (${slug}, ${title}, ${image}, (SELECT COALESCE(max(position), -1) + 1 FROM categories))
            ON CONFLICT (slug) DO NOTHING RETURNING slug`
        if (!rows.length) return res.status(409).json({ error: 'A category with that name already exists' })
        await refreshPages(res, [`/${slug}`])
        return res.status(201).json({ categories: await list(sql) })
    }

    const slug = String(b.slug || '')
    const current = await sql`SELECT * FROM categories WHERE slug = ${slug}`
    if (!current.length) return res.status(404).json({ error: 'Category not found' })

    if (req.method === 'PATCH') {
        // Move up or down by swapping places with the neighbour.
        if (b.move === 'up' || b.move === 'down') {
            const all = await sql`SELECT slug FROM categories ORDER BY position, title`
            const i = all.findIndex(c => c.slug === slug)
            const j = b.move === 'up' ? i - 1 : i + 1
            if (j >= 0 && j < all.length) {
                const order = all.map(c => c.slug)
                ;[order[i], order[j]] = [order[j], order[i]]
                await sql.transaction(order.map((s, pos) => sql`UPDATE categories SET position = ${pos} WHERE slug = ${s}`))
            }
            return res.status(200).json({ categories: await list(sql) })
        }
        const c = current[0]
        const title = b.title !== undefined ? cleanTitle(b.title) : c.title
        if (title.length < 2) return res.status(400).json({ error: 'Enter a category name' })
        let image = c.image
        if (b.image === null) image = null
        else if (typeof b.image === 'string') {
            if (!isStoredImage(b.image) && b.image !== c.image) return res.status(400).json({ error: 'Upload the photo again' })
            image = b.image
        }
        const hidden = b.hidden !== undefined ? !!b.hidden : c.hidden
        await sql`UPDATE categories SET title = ${title}, image = ${image}, hidden = ${hidden} WHERE slug = ${slug}`
        // Its page shows the title, and turns into "Page not found" while hidden.
        await refreshPages(res, [`/${slug}`, '/gallery'])
        return res.status(200).json({ categories: await list(sql) })
    }

    // Only empty categories can be deleted, so no product is left without one.
    if (req.method === 'DELETE') {
        const used = await sql`SELECT count(*)::int AS n FROM products WHERE category = ${slug}`
        if (used[0].n > 0) {
            return res.status(409).json({
                error: `This category still has ${used[0].n} product${used[0].n === 1 ? '' : 's'}. Move them to another category first, or hide the category instead.`
            })
        }
        await sql`DELETE FROM categories WHERE slug = ${slug}`
        await refreshPages(res, [`/${slug}`])
        return res.status(200).json({ categories: await list(sql) })
    }

    return res.status(405).end()
}, { admin: true })
