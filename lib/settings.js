// Server-only: shop settings stored in the site_settings table (key -> JSON value).
import { cleanDelivery, DEFAULT_DELIVERY } from '../utils/delivery'

export const getSetting = async (sql, key, fallback) => {
    const rows = await sql`SELECT value FROM site_settings WHERE key = ${key}`
    return rows.length ? rows[0].value : fallback
}

export const setSetting = (sql, key, value) => sql`
    INSERT INTO site_settings (key, value, updated_at) VALUES (${key}, ${JSON.stringify(value)}::jsonb, now())
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`

export const getDelivery = async (sql) => cleanDelivery(await getSetting(sql, 'delivery', DEFAULT_DELIVERY))
