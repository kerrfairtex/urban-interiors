import { db } from '../../../lib/db'
import { withUser } from '../../../lib/auth'
import { getAboutPhotos, getContent, getDelivery, setSetting } from '../../../lib/settings'
import { cleanAboutPhotos } from '../../../utils/aboutPhotos'
import { cleanContent } from '../../../utils/content'
import { cleanDelivery } from '../../../utils/delivery'

// Admin: read and change shop settings.
export default withUser(async (req, res) => {
    const sql = await db()
    if (req.method === 'GET') {
        const [delivery, content, aboutPhotos] = await Promise.all([getDelivery(sql), getContent(sql), getAboutPhotos(sql)])
        return res.status(200).json({ delivery, content, aboutPhotos })
    }

    // About page photos: saved, then the About page is rebuilt so they show right away.
    if (req.method === 'PATCH' && req.body?.aboutPhotos) {
        const aboutPhotos = cleanAboutPhotos(req.body.aboutPhotos)
        await setSetting(sql, 'aboutPhotos', aboutPhotos)
        try { await res.revalidate('/about') } catch (e) { console.error('Revalidate /about failed:', e.message) }
        return res.status(200).json({ aboutPhotos })
    }

    // Site content: saved, then the pages built ahead of time are rebuilt so it shows right away.
    if (req.method === 'PATCH' && req.body?.content) {
        const { content, error } = cleanContent(req.body.content, { strict: true })
        if (error) return res.status(400).json({ error })
        await setSetting(sql, 'content', content)
        const pages = ['/', '/about', '/contact', '/gallery']
        const results = await Promise.allSettled(pages.map(p => res.revalidate(p)))
        results.forEach((r, i) => r.status === 'rejected' && console.error(`Revalidate ${pages[i]} failed:`, r.reason?.message))
        return res.status(200).json({ content })
    }

    if (req.method === 'PATCH') {
        const raw = req.body?.delivery
        const fee = Number(raw?.fee)
        if (!Number.isFinite(fee) || fee < 0) return res.status(400).json({ error: 'Enter a delivery fee of 0 or more' })
        if (raw.freeOver !== '' && raw.freeOver != null && !(Number(raw.freeOver) > 0))
            return res.status(400).json({ error: 'Enter an order amount above 0, or leave it empty' })
        const delivery = cleanDelivery(raw)
        await setSetting(sql, 'delivery', delivery)
        return res.status(200).json({ delivery })
    }
    return res.status(405).end()
}, { admin: true })
