// /robots.txt: lets search engines crawl the shop, keeps them out of private pages,
// and points them to the sitemap. Preview copies of the site are blocked entirely.
import { isIndexable, siteUrl } from '../lib/site'

const PRIVATE = ['/admin', '/api/', '/cart', '/checkout', '/orders', '/wishlist', '/success', '/login', '/signup']

export const getServerSideProps = async ({ req, res }) => {
    const body = isIndexable(req)
        ? ['User-agent: *', 'Allow: /', ...PRIVATE.map(p => `Disallow: ${p}`), '', `Sitemap: ${siteUrl(req)}/sitemap.xml`, ''].join('\n')
        : ['User-agent: *', 'Disallow: /', ''].join('\n')
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.write(body)
    res.end()
    return { props: {} }
}

export default function Robots() { return null }
