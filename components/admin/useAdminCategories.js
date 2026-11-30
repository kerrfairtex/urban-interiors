// Every category, hidden ones included, for admin forms and filters. Falls back to the
// built-in list until the live one arrives.
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { DEFAULT_CATEGORIES } from '../../utils/categories'

let shared = null
const subscribers = new Set()

export const setAdminCategories = (list) => {
    shared = list
    subscribers.forEach(fn => fn(list))
}

export const useAdminCategories = () => {
    const [categories, setCategories] = useState(shared || DEFAULT_CATEGORIES)
    useEffect(() => {
        subscribers.add(setCategories)
        if (!shared) api('/api/admin/categories').then(({ categories }) => setAdminCategories(categories)).catch(() => { })
        return () => subscribers.delete(setCategories)
    }, [])
    return categories
}
