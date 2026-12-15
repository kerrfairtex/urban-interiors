import { db, isUuid } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { isStoredImage } from '../../../lib/storage'

const cleanCaption = (t) => String(t ?? '').trim().replace(/\s+/g, ' ').slice(0, 200)

const list = (sql) => sql`SELECT id, url, caption, category, position, in_hero AS "inHero", created_at AS "createdAt"
    FROM gallery_photos ORDER BY position, created_at`

// A category slug that exists, or null for workshop photos.
const checkCategory = async (sql, slug) => {
    if (!slug) return { value: null }
    const rows = await sql`SELECT 1 FROM categories WHERE slug = ${String(slug)}`
    return rows.length ? { value: String(slug) } : { error: 'Choose a category from the list' }
}

// The gallery page, and the home page's newest photos ("Recent work") and banner, are built
// ahead of time: rebuild both after a change so it shows right away.
const refreshHome = async (res) => {
    const pages = ['/', '/gallery']
    const results = await Promise.allSettled(pages.map(p => res.revalidate(p)))
    results.forEach((r, i) => r.status === 'rejected' && console.error(`Revalidate ${pages[i]} failed:`, r.reason?.message))
}

// Admin: gallery photos - add (uploaded to storage first), edit caption and category,
// reorder and remove.
export default withUser(async (req, res) => {
    const sql = await db()
    const b = req.body || {}

    if (req.method === 'GET') return res.status(200).json({ photos: await list(sql) })

    if (req.method === 'POST') {
        const photos = (Array.isArray(b.photos) ? b.photos : []).slice(0, 30)
        if (!photos.length || photos.some(p => !isStoredImage(String(p?.url || ''))))
            return res.status(400).json({ error: 'Upload the photos first' })
        const cat = await checkCategory(sql, b.category)
        if (cat.error) return res.status(400).json({ error: cat.error })
        // New photos go first, in the order they were picked.
        const [{ first }] = await sql`SELECT COALESCE(min(position), 0) AS first FROM gallery_photos`
        await sql.transaction(photos.map((p, i) => sql`
            INSERT INTO gallery_photos (url, caption, category, position, in_hero)
            VALUES (${p.url}, ${cleanCaption(p.caption)}, ${cat.value}, ${first - photos.length + i}, ${b.inHero !== false})`))
        await refreshHome(res)
        return res.status(201).json({ photos: await list(sql) })
    }

    if (!isUuid(b.id)) return res.status(400).json({ error: 'Invalid photo' })
    const current = await sql`SELECT * FROM gallery_photos WHERE id = ${b.id}`
    if (!current.length) return res.status(404).json({ error: 'Photo not found' })

    if (req.method === 'PATCH') {
        if (b.move === 'up' || b.move === 'down' || b.move === 'first') {
            const order = (await sql`SELECT id FROM gallery_photos ORDER BY position, created_at`).map(r => r.id)
            const i = order.indexOf(b.id)
            if (b.move === 'first') order.unshift(...order.splice(i, 1))
            else {
                const j = b.move === 'up' ? i - 1 : i + 1
                if (j >= 0 && j < order.length) [order[i], order[j]] = [order[j], order[i]]
            }
            await sql.transaction(order.map((id, pos) => sql`UPDATE gallery_photos SET position = ${pos} WHERE id = ${id}`))
            await refreshHome(res) // the banner follows the gallery order
            return res.status(200).json({ photos: await list(sql) })
        }
        const p = current[0]
        const caption = b.caption !== undefined ? cleanCaption(b.caption) : p.caption
        let category = p.category
        if (b.category !== undefined) {
            const cat = await checkCategory(sql, b.category)
            if (cat.error) return res.status(400).json({ error: cat.error })
            category = cat.value
        }
        const inHero = typeof b.inHero === 'boolean' ? b.inHero : p.in_hero
        // Swap the photo file, e.g. an old full-size Blob photo for its smaller Supabase copy.
        let url = p.url
        if (b.url !== undefined) {
            if (!isStoredImage(String(b.url))) return res.status(400).json({ error: 'Upload the photo first' })
            url = String(b.url)
        }
        await sql`UPDATE gallery_photos SET url = ${url}, caption = ${caption}, category = ${category}, in_hero = ${inHero} WHERE id = ${b.id}`
        await refreshHome(res)
        return res.status(200).json({ photos: await list(sql) })
    }

    if (req.method === 'DELETE') {
        await sql`DELETE FROM gallery_photos WHERE id = ${b.id}`
        await refreshHome(res)
        return res.status(200).json({ photos: await list(sql) })
    }

    return res.status(405).end()
}, { admin: true })
