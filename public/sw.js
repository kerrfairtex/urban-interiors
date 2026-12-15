// Service worker for the installed app (and the website): makes the shop installable and
// keeps it usable on a weak or dropped connection. It never shows an out-of-date shop on
// purpose: pages and their data always come from the network first.
//
//   Pages and page data   network first; public pages keep a copy for when offline.
//                         Cart, checkout, orders, wishlist, account and admin pages are
//                         never stored (shared phones).
//   Site code and icons   from the cache (their file names change with every deploy).
//   The site's pictures   from the cache, refreshed in the background.
//   Everything else       straight to the network (API calls, Supabase photos, other sites).
//
// Change VERSION when this file's caching rules change: old caches are then cleared.
const VERSION = 'v1'
const PAGES = `pages-${VERSION}`
const STATIC = `static-${VERSION}`
const IMAGES = `images-${VERSION}`
const OFFLINE = '/offline'
const PRECACHE = [OFFLINE, '/icons/icon-192.png', '/icons/apple-touch-icon.png', '/favicon.ico']

const PRIVATE = /^\/(admin|cart|checkout|orders|wishlist|success|login|signup|forgot-password|reset-password|api)(\/|$)/

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(PAGES).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keep = [PAGES, STATIC, IMAGES]
        for (const name of await caches.keys()) if (!keep.includes(name)) await caches.delete(name)
        await self.clients.claim()
    })())
})

// Keeps a cache to its newest `max` entries.
const trim = async (name, max) => {
    const cache = await caches.open(name)
    const keys = await cache.keys()
    for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key)
}

const storable = (res) => res && res.ok && res.type === 'basic' && !res.headers.get('Cache-Control')?.includes('no-store')

const networkFirst = async (request, { fallbackToOffline }) => {
    const cache = await caches.open(PAGES)
    try {
        const res = await fetch(request)
        if (storable(res) && !res.redirected) {
            cache.put(request, res.clone()).then(() => trim(PAGES, 40))
        }
        return res
    } catch (e) {
        const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' })
        if (cached) return cached
        if (fallbackToOffline) return (await cache.match(OFFLINE)) || Response.error()
        throw e
    }
}

const cacheFirst = async (request) => {
    const cache = await caches.open(STATIC)
    const cached = await cache.match(request)
    if (cached) return cached
    const res = await fetch(request)
    if (storable(res)) cache.put(request, res.clone())
    return res
}

const staleWhileRevalidate = async (request) => {
    const cache = await caches.open(IMAGES)
    const cached = await cache.match(request)
    const fresh = fetch(request).then(res => {
        if (storable(res)) cache.put(request, res.clone()).then(() => trim(IMAGES, 150))
        return res
    }).catch(() => cached)
    return cached || fresh
}

self.addEventListener('fetch', (event) => {
    const { request } = event
    if (request.method !== 'GET') return
    const url = new URL(request.url)
    if (url.origin !== self.location.origin) return

    const path = url.pathname

    // Page data for moving between pages in the app (/_next/data/<build>/<page>.json).
    if (path.startsWith('/_next/data/')) {
        const page = path.replace(/^\/_next\/data\/[^/]+/, '').replace(/\.json$/, '')
        if (PRIVATE.test(page)) return
        event.respondWith(networkFirst(request, { fallbackToOffline: false }))
        return
    }

    if (request.mode === 'navigate') {
        if (PRIVATE.test(path)) {
            // Not stored, but still gets the offline page when there is no connection.
            event.respondWith(fetch(request).catch(async () => (await caches.match(OFFLINE)) || Response.error()))
            return
        }
        event.respondWith(networkFirst(request, { fallbackToOffline: true }))
        return
    }

    if (PRIVATE.test(path)) return

    if (path.startsWith('/_next/static/') || path.startsWith('/icons/') || path === '/favicon.ico') {
        event.respondWith(cacheFirst(request))
        return
    }

    if (request.destination === 'image') {
        event.respondWith(staleWhileRevalidate(request))
    }
})
