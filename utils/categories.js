// Shop categories. They live in the database and are managed in admin (Categories tab);
// this built-in list is what the database starts with, and what the site shows for the
// split second before the live list arrives. `slug` is the page URL and the `category`
// value stored on products, so it never changes once created; the title can.
import { useEffect, useState } from 'react'

export const DEFAULT_CATEGORIES = [
    { title: 'Sofa', slug: 'sofa' },
    { title: 'Bed', slug: 'bed' },
    { title: 'Nightstand', slug: 'nightstand' },
    { title: 'Dresser', slug: 'dresser' },
    { title: 'Wardrobe & Armoire', slug: 'ward-robe' },
    { title: 'Shoe rack', slug: 'shoe-rack' },
    { title: 'Shelf & Bookcase', slug: 'shelf' },
    { title: 'TV console', slug: 'tv-console' },
    { title: 'Table and chair', slug: 'table-and-chair' },
    { title: 'Dining Room Sets', slug: 'dining-room-sets' },
    { title: 'Buffet & Sideboard', slug: 'buffet-and-sideboard' },
    { title: 'Coffee Table', slug: 'coffee-table' },
    { title: 'Desk', slug: 'desk' },
    { title: 'Bench', slug: 'bench' },
    { title: 'Doors', slug: 'doors' }
]

// Site pages that live at the top level, which a category slug must not take over.
export const RESERVED_SLUGS = [
    'admin', 'api', 'cart', 'checkout', 'login', 'logout', 'orders', 'products', 'signup', 'success',
    'wishlist', 'track-order', 'search', 'about', 'contact', 'gallery', 'bulk-orders', 'blog', 'account', 'static',
    'terms', 'privacy', 'forgot-password', 'reset-password',
    'favicon.ico', 'robots.txt', 'sitemap.xml', '404', '500'
]

export const slugify = (title) => String(title || '').toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

export const titleFor = (categories, slug) =>
    (categories || []).find(c => c.slug === slug)?.title ||
    DEFAULT_CATEGORIES.find(c => c.slug === slug)?.title ||
    String(slug || '').replaceAll('-', ' ')

// Kept for older imports: a title from the built-in list only.
export const categoryTitle = (slug) => titleFor(null, slug)

// Visible categories for the shop, fetched once per page load and shared by every component.
let cached = null
let pending = null
const STORAGE_KEY = 'ui:categories'
const fetchCategories = () => {
    if (!pending) {
        pending = fetch('/api/categories')
            .then(r => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
            .then(({ categories }) => {
                cached = categories
                try { localStorage.setItem(STORAGE_KEY, JSON.stringify(categories)) } catch { }
                return categories
            })
            .catch(() => { pending = null; return cached || DEFAULT_CATEGORIES })
    }
    return pending
}

export const useCategories = () => {
    const [categories, setCategories] = useState(cached || DEFAULT_CATEGORIES)
    useEffect(() => {
        let alive = true
        if (!cached) {
            // Last visit's list first, so a renamed or hidden category doesn't flash.
            try {
                const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
                if (Array.isArray(saved) && saved.length) setCategories(saved)
            } catch { }
        }
        fetchCategories().then(list => { if (alive) setCategories(list) })
        return () => { alive = false }
    }, [])
    return categories
}

// After an admin change, so the rest of the open site picks it up.
export const refreshCategories = () => {
    cached = null
    pending = null
    return fetchCategories()
}
