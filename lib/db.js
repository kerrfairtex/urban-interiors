// Server-only: Postgres access, on Supabase. SUPABASE_DB_URL is the Supabase
// transaction pooler (port 6543), which suits serverless functions. If it is not set,
// the old Neon DATABASE_URL is used, so removing it on Vercel rolls the site back.
import postgres from 'postgres'
import crypto from 'crypto'
import { runSeeds } from './seed'
import { makeOrderRef } from '../utils/orderTracking'
import { DEFAULT_CATEGORIES } from '../utils/categories'
import { DEFAULT_GALLERY } from '../utils/gallery'

export const isUuid = (v) =>
    typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)

let sqlClient = null
let schemaReady = null

// Keeps the interface the code was written against (Neon's):
//   await sql`...`                      -> array of rows
//   await sql.transaction([sql`...`, …]) -> array of row arrays, all in one transaction
// sql`...` only describes a query; it runs when awaited, or inside transaction().
// JSON parameters: the code passes JSON.stringify(...) text to ::jsonb. postgres.js would
// encode that text a second time and store a JSON *string*, so text goes through as is.
const jsonAsIs = { serialize: (v) => (typeof v === 'string' ? v : JSON.stringify(v)), parse: JSON.parse }

const makeClient = (url) => {
    const pg = postgres(url, {
        prepare: false, // the transaction pooler can't keep prepared statements
        // No pipelining: when all connections are busy, postgres.js would otherwise send the next
        // query down a busy connection. A query with no values goes as a "simple" query, and the
        // Supabase pooler never answers one sent that way, so the request hangs until the 300 s
        // function timeout (e.g. /sitemap.xml with 4 queries at once). Extra queries now wait.
        max_pipeline: 0,
        max: 3,
        idle_timeout: 20,
        connect_timeout: 15,
        ssl: 'require',
        transform: { undefined: null },
        types: {
            json: { to: 114, from: [114], ...jsonAsIs },
            jsonb: { to: 3802, from: [3802], ...jsonAsIs }
        }
    })
    const rows = (result) => Array.from(result)
    const sql = (strings, ...values) => {
        const query = {
            strings,
            values,
            then: (onDone, onFail) => pg(strings, ...values).then(rows).then(onDone, onFail),
            catch: (onFail) => query.then(undefined, onFail)
        }
        return query
    }
    sql.transaction = (queries) =>
        pg.begin(tx => queries.map(q => tx(q.strings, ...q.values))).then(results => results.map(rows))
    return sql
}

export const getSql = () => {
    if (!sqlClient) {
        const url = process.env.SUPABASE_DB_URL || process.env.DATABASE_URL || process.env.POSTGRES_URL
        if (!url) throw new Error('SUPABASE_DB_URL is not set. Add the Supabase transaction pooler connection string on Vercel.')
        sqlClient = makeClient(url)
    }
    return sqlClient
}

// Tables are created on first use, so a fresh database works without a migration step.
export const ensureSchema = () => {
    if (!schemaReady) {
        const sql = getSql()
        schemaReady = (async () => {
            await sql`CREATE TABLE IF NOT EXISTS app_secrets (
                name TEXT PRIMARY KEY,
                value TEXT NOT NULL
            )`
            await sql`CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                fullname TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                is_admin BOOLEAN NOT NULL DEFAULT FALSE,
                cart JSONB NOT NULL DEFAULT '{"totalItems":0,"totalPrice":0,"items":{}}'::jsonb,
                wishlist JSONB NOT NULL DEFAULT '[]'::jsonb,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            await sql`CREATE TABLE IF NOT EXISTS products (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                product_name TEXT NOT NULL,
                product_price NUMERIC NOT NULL,
                category TEXT NOT NULL,
                subcategory TEXT[] NOT NULL DEFAULT '{}',
                color TEXT[] NOT NULL DEFAULT '{}',
                color_value TEXT[] NOT NULL DEFAULT '{}',
                width NUMERIC,
                length NUMERIC,
                height NUMERIC,
                images TEXT[] NOT NULL DEFAULT '{}',
                description TEXT NOT NULL DEFAULT '',
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            await sql`CREATE INDEX IF NOT EXISTS products_category_idx ON products (category, created_at)`
            // Shop categories, managed in admin. The slug is the page URL and products.category,
            // so it never changes; the title can. First run copies the built-in list.
            await sql`CREATE TABLE IF NOT EXISTS categories (
                slug TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                image TEXT,
                position INT NOT NULL DEFAULT 0,
                hidden BOOLEAN NOT NULL DEFAULT FALSE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            // Copied once; the marker is written last so an interrupted copy is redone next time.
            const seeded = await sql`SELECT 1 FROM app_secrets WHERE name = 'seed:categories-v1'`
            if (!seeded.length) {
                for (const [i, c] of DEFAULT_CATEGORIES.entries()) {
                    await sql`INSERT INTO categories (slug, title, position) VALUES (${c.slug}, ${c.title}, ${i})
                        ON CONFLICT (slug) DO NOTHING`
                }
                await sql`INSERT INTO app_secrets (name, value) VALUES ('seed:categories-v1', 'done')
                    ON CONFLICT (name) DO NOTHING`
            }
            // Bulk / business quote requests from /bulk-orders. items: [{ productId?, name, quantity, notes, unitPrice? }];
            // estimate is the list-price total of catalog items; quote is the price the shop offers.
            await sql`CREATE TABLE IF NOT EXISTS bulk_requests (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                ref TEXT NOT NULL UNIQUE,
                name TEXT NOT NULL,
                company TEXT NOT NULL DEFAULT '',
                business_type TEXT NOT NULL DEFAULT '',
                phone TEXT NOT NULL DEFAULT '',
                email TEXT NOT NULL DEFAULT '',
                city TEXT NOT NULL DEFAULT '',
                needed_by DATE,
                budget TEXT NOT NULL DEFAULT '',
                items JSONB NOT NULL DEFAULT '[]'::jsonb,
                notes TEXT NOT NULL DEFAULT '',
                estimate NUMERIC NOT NULL DEFAULT 0,
                status TEXT NOT NULL DEFAULT 'New',
                quote NUMERIC,
                admin_note TEXT NOT NULL DEFAULT '',
                created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                updated_at TIMESTAMPTZ
            )`
            // Shop settings changed in admin (e.g. 'delivery' -> { fee, freeOver }).
            await sql`CREATE TABLE IF NOT EXISTS site_settings (
                key TEXT PRIMARY KEY,
                value JSONB NOT NULL,
                updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            // Gallery photos of finished work and the workshop, managed in admin. category is a
            // category slug, or NULL for workshop photos.
            await sql`CREATE TABLE IF NOT EXISTS gallery_photos (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                url TEXT NOT NULL,
                caption TEXT NOT NULL DEFAULT '',
                category TEXT,
                position INT NOT NULL DEFAULT 0,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            const gallerySeeded = await sql`SELECT 1 FROM app_secrets WHERE name = 'seed:gallery-v1'`
            if (!gallerySeeded.length) {
                await sql.transaction([
                    sql`DELETE FROM gallery_photos WHERE url LIKE '/ka-elton/%'`,
                    ...DEFAULT_GALLERY.map((g, i) => sql`INSERT INTO gallery_photos (url, caption, category, position)
                        VALUES (${g.url}, ${g.caption}, ${g.category}, ${i})`),
                    sql`INSERT INTO app_secrets (name, value) VALUES ('seed:gallery-v1', 'done') ON CONFLICT (name) DO NOTHING`
                ])
            }
            // Gallery photos can also rotate in the home page banner (admin "Show in home banner").
            await sql`ALTER TABLE gallery_photos ADD COLUMN IF NOT EXISTS in_hero BOOLEAN NOT NULL DEFAULT FALSE`
            const heroSeeded = await sql`SELECT 1 FROM app_secrets WHERE name = 'seed:hero-v1'`
            if (!heroSeeded.length) {
                // The banner used to be a fixed list of the workshop photos: start with every photo on.
                await sql.transaction([
                    sql`UPDATE gallery_photos SET in_hero = TRUE`,
                    sql`INSERT INTO app_secrets (name, value) VALUES ('seed:hero-v1', 'done') ON CONFLICT (name) DO NOTHING`
                ])
            }
            // Free delivery to the towns around the workshop (added 2026-12-02 at the owner's request).
            // Runs once; after that the list is edited in admin → Settings → Delivery.
            const areasSeeded = await sql`SELECT 1 FROM app_secrets WHERE name = 'seed:free-areas-v1'`
            if (!areasSeeded.length) {
                const areas = JSON.stringify(["Barili", "Dumanjug", "Ronda", "Alcantara", "Moalboal"])
                await sql.transaction([
                    sql`INSERT INTO site_settings (key, value) VALUES ('delivery', jsonb_build_object('fee', 500, 'freeOver', NULL, 'freeAreas', ${areas}::jsonb))
                        ON CONFLICT (key) DO UPDATE SET value = site_settings.value || jsonb_build_object('freeAreas', ${areas}::jsonb), updated_at = now()`,
                    sql`INSERT INTO app_secrets (name, value) VALUES ('seed:free-areas-v1', 'done') ON CONFLICT (name) DO NOTHING`
                ])
            }
            // Photos per view, 3D model, wood, sizes, variants, stains and finishes (see utils/productOptions.js).
            await sql`ALTER TABLE products ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'::jsonb`
            // Hidden products stay in the database (past orders and inquiries point to them) but not in the shop.
            await sql`ALTER TABLE products ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE`
            await sql`ALTER TABLE products ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ`
            await sql`CREATE TABLE IF NOT EXISTS orders (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                status TEXT NOT NULL DEFAULT 'Pending',
                total_price NUMERIC NOT NULL,
                fullname TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                state TEXT NOT NULL,
                city TEXT NOT NULL,
                address TEXT NOT NULL,
                items JSONB NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            await sql`CREATE INDEX IF NOT EXISTS orders_user_idx ON orders (user_id, created_at)`
            // Order tracking: a short reference customers can type, and a history of status changes.
            await sql`ALTER TABLE orders ADD COLUMN IF NOT EXISTS ref TEXT`
            await sql`CREATE UNIQUE INDEX IF NOT EXISTS orders_ref_idx ON orders (ref)`
            await sql`CREATE TABLE IF NOT EXISTS order_events (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
                status TEXT NOT NULL,
                note TEXT NOT NULL DEFAULT '',
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            await sql`CREATE INDEX IF NOT EXISTS order_events_order_idx ON order_events (order_id, created_at)`
            // The delivery fee charged on the order (part of total_price); NULL for older orders.
            await sql`ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_fee NUMERIC`
            // TRUE when the customer made the change (cancelling their own order), not the shop.
            await sql`ALTER TABLE order_events ADD COLUMN IF NOT EXISTS by_customer BOOLEAN NOT NULL DEFAULT FALSE`
            // Orders placed before tracking existed: give them a reference and an "Order placed" event.
            for (const { id } of await sql`SELECT id FROM orders WHERE ref IS NULL`) {
                await sql`UPDATE orders SET ref = ${makeOrderRef(crypto.randomBytes)} WHERE id = ${id} AND ref IS NULL`
            }
            await sql`INSERT INTO order_events (order_id, status, created_at)
                SELECT o.id, 'Pending', o.created_at FROM orders o
                WHERE NOT EXISTS (SELECT 1 FROM order_events e WHERE e.order_id = o.id)`
            await sql`CREATE TABLE IF NOT EXISTS inquiries (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                product_id UUID REFERENCES products(id) ON DELETE SET NULL,
                product_name TEXT NOT NULL,
                selection JSONB NOT NULL DEFAULT '{}'::jsonb,
                quoted_price NUMERIC,
                name TEXT NOT NULL,
                phone TEXT NOT NULL DEFAULT '',
                email TEXT NOT NULL DEFAULT '',
                message TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'New',
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            // Forgot password: one-time links (only a hash of the token is stored).
            await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS password_changed_at TIMESTAMPTZ`
            await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS session_version INT NOT NULL DEFAULT 0`
            await sql`CREATE TABLE IF NOT EXISTS password_resets (
                token_hash TEXT PRIMARY KEY,
                user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                expires_at TIMESTAMPTZ NOT NULL,
                used_at TIMESTAMPTZ
            )`
            await sql`CREATE INDEX IF NOT EXISTS password_resets_user_idx ON password_resets (user_id, created_at)`
            // Failed sign-ins, keyed 'email:...' or 'ip:...' (see lib/loginLimit.js).
            await sql`CREATE TABLE IF NOT EXISTS login_failures (
                id BIGSERIAL PRIMARY KEY,
                key TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )`
            await sql`CREATE INDEX IF NOT EXISTS login_failures_key_idx ON login_failures (key, created_at)`
            // The session-signing secret lives in the database, so no AUTH_SECRET env var is needed.
            await sql`INSERT INTO app_secrets (name, value)
                VALUES ('session', ${crypto.randomBytes(32).toString('hex')})
                ON CONFLICT (name) DO NOTHING`
            await runSeeds(sql)
        })().catch((e) => {
            schemaReady = null
            throw e
        })
    }
    return schemaReady
}

export const db = async () => {
    await ensureSchema()
    return getSql()
}

export const toProduct = (row) => ({
    pid: row.id,
    productName: row.product_name,
    productPrice: Number(row.product_price),
    category: row.category,
    subcategory: row.subcategory,
    color: row.color,
    colorValue: row.color_value,
    width: row.width === null ? null : Number(row.width),
    length: row.length === null ? null : Number(row.length),
    height: row.height === null ? null : Number(row.height),
    images: row.images,
    desc: row.description,
    details: row.details || {},
    hidden: !!row.hidden,
    createdAt: row.created_at,
    updatedAt: row.updated_at || null
})

export const toInquiry = (row) => ({
    id: row.id,
    productId: row.product_id,
    productName: row.product_name,
    selection: row.selection,
    quotedPrice: row.quoted_price === null ? null : Number(row.quoted_price),
    name: row.name,
    phone: row.phone,
    email: row.email,
    message: row.message,
    status: row.status,
    createdAt: row.created_at
})

// Attaches each order's status history (oldest first) to the order rows, in one query.
export const withEvents = (sql, rows) => {
    const ids = rows.map(r => r.id)
    if (!ids.length) return Promise.resolve(rows)
    return sql`SELECT order_id, status, note, by_customer, created_at FROM order_events
               WHERE order_id = ANY(${ids}::uuid[]) ORDER BY created_at ASC`
        .then(events => rows.map(r => ({
            ...r,
            events: events.filter(e => e.order_id === r.id)
                .map(e => ({ status: e.status, note: e.note, byCustomer: e.by_customer, at: e.created_at }))
        })))
}

export const toBulk = (row) => ({
    id: row.id,
    ref: row.ref,
    name: row.name,
    company: row.company,
    businessType: row.business_type,
    phone: row.phone,
    email: row.email,
    city: row.city,
    neededBy: row.needed_by ? new Date(row.needed_by).toISOString().slice(0, 10) : null,
    budget: row.budget,
    items: row.items || [],
    notes: row.notes,
    estimate: Number(row.estimate),
    status: row.status,
    quote: row.quote === null ? null : Number(row.quote),
    adminNote: row.admin_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at
})

export const toOrder = (row) => ({
    pid: row.id,
    orderId: row.id,
    ref: row.ref,
    events: row.events || [],
    uid: row.user_id,
    status: row.status,
    date: row.created_at,
    totalPrice: Number(row.total_price),
    deliveryFee: row.delivery_fee === null || row.delivery_fee === undefined ? null : Number(row.delivery_fee),
    fullname: row.fullname,
    email: row.email,
    phone: row.phone,
    state: row.state,
    city: row.city,
    address: row.address,
    items: row.items
})

export const toProfile = (row) => ({
    uid: row.id,
    fullname: row.fullname,
    displayName: row.fullname,
    email: row.email,
    isAdmin: row.is_admin,
    cart: row.cart,
    wishlist: row.wishlist
})
