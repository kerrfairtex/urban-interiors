import crypto from 'crypto'
import { db, isUuid, toBulk, toProduct } from '../../lib/db'
import { withErrors } from '../../lib/auth'
import { notifyBulkRequest } from '../../lib/notify'
import { BUSINESS_TYPES, MAX_BULK_ITEMS } from '../../utils/bulk'
import { makeOrderRef } from '../../utils/orderTracking'
import { startingPrice } from '../../utils/productOptions'

// Public: a business asks for a quote on many pieces (no account needed). Catalog
// items are looked up here, so names and list prices can't be made up by the browser.
export default withErrors(async (req, res) => {
    if (req.method !== 'POST') return res.status(405).end()
    const b = req.body || {}
    const text = (v, max) => String(v ?? '').trim().replace(/\s+/g, ' ').slice(0, max)
    const name = text(b.name, 100)
    const company = text(b.company, 150)
    const businessType = BUSINESS_TYPES.includes(b.businessType) ? b.businessType : ''
    const phone = text(b.phone, 40)
    const email = text(b.email, 200)
    const city = text(b.city, 120)
    const budget = text(b.budget, 120)
    const notes = String(b.notes ?? '').trim().slice(0, 3000)

    if (b.website) return res.status(201).json({ ok: true }) // bots fill in the hidden field
    if (name.length < 2) return res.status(400).json({ error: 'Please enter your name' })
    if (!phone && !email) return res.status(400).json({ error: 'Please enter a phone number or email so we can send your quote' })
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email' })
    if (phone && !/^[0-9+()\-\s]{7,20}$/.test(phone)) return res.status(400).json({ error: 'Please enter a valid phone number' })

    let neededBy = null
    if (b.neededBy) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(b.neededBy) || Number.isNaN(Date.parse(b.neededBy)))
            return res.status(400).json({ error: 'Please pick a valid date' })
        neededBy = b.neededBy
    }

    const raw = (Array.isArray(b.items) ? b.items : []).slice(0, MAX_BULK_ITEMS)
    const sql = await db()
    const ids = [...new Set(raw.map(i => i?.productId).filter(isUuid))]
    const products = ids.length
        ? Object.fromEntries((await sql`SELECT * FROM products WHERE id = ANY(${ids}::uuid[]) AND NOT hidden`).map(r => [r.id, toProduct(r)]))
        : {}
    const items = []
    for (const i of raw) {
        const quantity = Math.round(Number(i?.quantity))
        if (!(quantity >= 1 && quantity <= 10000)) return res.status(400).json({ error: 'Each quantity must be between 1 and 10,000' })
        const itemNotes = text(i?.notes, 300)
        const p = products[i?.productId]
        if (p) {
            items.push({ productId: p.pid, category: p.category, name: p.productName, quantity, notes: itemNotes, unitPrice: startingPrice(p) })
        } else {
            const custom = text(i?.name, 150)
            if (custom.length < 2) continue
            items.push({ name: custom, quantity, notes: itemNotes, custom: true })
        }
    }
    if (!items.length) return res.status(400).json({ error: 'Add at least one item with a quantity' })
    const estimate = items.reduce((sum, i) => sum + (i.unitPrice || 0) * i.quantity, 0)

    let row
    for (let attempt = 0; ; attempt++) {
        try {
            ;[row] = await sql`
                INSERT INTO bulk_requests (ref, name, company, business_type, phone, email, city, needed_by, budget, items, notes, estimate)
                VALUES (${makeOrderRef(crypto.randomBytes, 'BQ')}, ${name}, ${company}, ${businessType}, ${phone}, ${email}, ${city},
                        ${neededBy}, ${budget}, ${JSON.stringify(items)}::jsonb, ${notes}, ${estimate})
                RETURNING *`
            break
        } catch (e) {
            if (attempt < 2 && e.code === '23505') continue
            throw e
        }
    }
    const request = toBulk(row)

    const host = req.headers['x-forwarded-host'] || req.headers.host
    try {
        await notifyBulkRequest({ request, siteUrl: host ? `https://${host}` : '' })
    } catch (e) {
        console.error('Bulk request email failed:', e.message)
    }
    return res.status(201).json({ ok: true, ref: request.ref })
})
