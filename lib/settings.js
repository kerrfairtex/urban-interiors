// Server-only: shop settings stored in the site_settings table (key -> JSON value).
import { cleanDelivery, DEFAULT_DELIVERY } from '../utils/delivery'
import { cleanContent, DEFAULT_CONTENT } from '../utils/content'
import { cleanAboutPhotos } from '../utils/aboutPhotos'

export const getSetting = async (sql, key, fallback) => {
    const rows = await sql`SELECT value FROM site_settings WHERE key = ${key}`
    return rows.length ? rows[0].value : fallback
}

export const setSetting = (sql, key, value) => sql`
    INSERT INTO site_settings (key, value, updated_at) VALUES (${key}, ${JSON.stringify(value)}::jsonb, now())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`

export const getDelivery = async (sql) => cleanDelivery(await getSetting(sql, 'delivery', DEFAULT_DELIVERY))

export const getContent = async (sql) => cleanContent(await getSetting(sql, 'content', DEFAULT_CONTENT))

export const getAboutPhotos = async (sql) => cleanAboutPhotos(await getSetting(sql, 'aboutPhotos', {}))

// For getStaticProps: content from the database, or the defaults if it can't be reached.
export const loadContent = async () => {
    try {
        const { db } = await import('./db')
        return await getContent(await db())
    } catch (e) {
        console.error('Content load failed:', e.message)
        return DEFAULT_CONTENT
    }
}
