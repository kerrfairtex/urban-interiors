// /sitemap.xml: every public page search engines should know about - the homepage,
// the shop, each visible category that has products, and each visible product with
// its photos. Built from the live database, so new and edited products appear on
// their own; hidden products and categories are left out.
import { db } from '../lib/db'
import { siteUrl } from '../lib/site'

const xml = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]))
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null)

const entry = ({ loc, lastmod, changefreq, priority, images = [] }) => [
    '  <url>',
    `    <loc>${xml(loc)}</loc>`,
    lastmod && `    <lastmod>${lastmod}</lastmod>`,
    changefreq && `    <changefreq>${changefreq}</changefreq>`,
    priority && `    <priority>${priority}</priority>`,
    ...images.map(i => `    <image:image><image:loc>${xml(i.loc)}</image:loc></image:image>`),
    '  </url>'
].filter(Boolean).join('\n')

export const getServerSideProps = async ({ req, res }) => {
    const site = siteUrl(req)
    const abs = (src) => (/^https?:\/\//.test(src) ? src : `${site}${src.startsWith('/') ? '' : '/'}${src}`)
    const sql = await db()
    const [products, categories, galleryPhotos, gallery] = await Promise.all([
        sql`SELECT p.id, p.category, p.images, p.details, COALESCE(p.updated_at, p.created_at) AS changed
            FROM products p JOIN categories c ON c.slug = p.category
            WHERE NOT p.hidden
            ORDER BY c.position, p.created_at`,
        sql`SELECT c.slug, max(COALESCE(p.updated_at, p.created_at)) AS changed
            FROM categories c JOIN products p ON p.category = c.slug AND NOT p.hidden
            WHERE NOT c.hidden
            GROUP BY c.slug, c.position ORDER BY c.position`,
        sql`SELECT url, caption FROM gallery_photos ORDER BY position, created_at`,
        sql`SELECT max(created_at) AS changed FROM gallery_photos`
    ])
    const newest = day(products.reduce((m, p) => (!m || p.changed > m ? p.changed : m), null))

    const urls = [
        entry({ loc: `${site}/`, lastmod: newest, changefreq: 'weekly', priority: '1.0' }),
        entry({ loc: `${site}/products`, lastmod: newest, changefreq: 'weekly', priority: '0.9' }),
        ...categories.map(c => entry({ loc: `${site}/${c.slug}`, lastmod: day(c.changed), changefreq: 'weekly', priority: '0.8' })),
        ...products.map(p => {
            // Main photos plus the per-view photos, without repeats; Google reads up to 1,000.
            const photos = [...new Set([...(p.images || []), ...Object.values(p.details?.views || {})])].filter(Boolean)
            return entry({
                loc: `${site}/${p.category}/${p.id}`,
                lastmod: day(p.changed),
                changefreq: 'monthly',
                priority: '0.7',
                images: photos.slice(0, 20).map(src => ({ loc: abs(src) }))
            })
        }),
        entry({ loc: `${site}/gallery`, lastmod: day(gallery[0]?.changed), changefreq: 'monthly', priority: '0.6',
            images: galleryPhotos.slice(0, 1000).map(g => ({ loc: abs(g.url), caption: g.caption })) }),
        entry({ loc: `${site}/about`, changefreq: 'yearly', priority: '0.5' }),
        entry({ loc: `${site}/bulk-orders`, changefreq: 'yearly', priority: '0.5' }),
        entry({ loc: `${site}/contact`, changefreq: 'yearly', priority: '0.5' }),
        entry({ loc: `${site}/terms`, changefreq: 'yearly', priority: '0.2' }),
        entry({ loc: `${site}/privacy`, changefreq: 'yearly', priority: '0.2' })
    ]

    const body = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
        ...urls,
        '</urlset>',
        ''
    ].join('\n')

    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    // Cached for an hour at the edge; product edits show up after that.
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.write(body)
    res.end()
    return { props: {} }
}

export default function Sitemap() { return null }
