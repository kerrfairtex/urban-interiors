// Server-only: rebuilds pages that are built ahead of time (home, gallery, category and
// product pages) right after an admin change, so it shows at once instead of within a minute.
// A failed rebuild is only logged: the page still refreshes on its own within a minute.
export const refreshPages = async (res, paths) => {
    const unique = [...new Set(paths.filter(Boolean))]
    const results = await Promise.allSettled(unique.map(p => res.revalidate(p)))
    results.forEach((r, i) => r.status === 'rejected' && console.error(`Revalidate ${unique[i]} failed:`, r.reason?.message))
}

// The pages that show a product: its own page and its category's list.
export const productPaths = (product) =>
    product?.category ? [`/${product.category}`, product.id || product.pid ? `/${product.category}/${product.id || product.pid}` : null] : []
