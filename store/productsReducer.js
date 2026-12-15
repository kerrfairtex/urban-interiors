import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { api } from "../utils/api";

// `lastVisible` is the offset of the next page to load; `filter` is the active colour/price
// filter, so "Load more" keeps loading matching products only. `category` is the list the
// data belongs to, so a page coming back into view (e.g. the phone's Back button) can show the
// list it already has, with every "Load more" page, instead of loading it again from the top.
const dataState = {
    category: null,
    isLoading: true,
    isFetching: false,
    isLoaded: false,
    error: null,
    data: {},
    lastVisible: null,
    total: null,
    endOfData: false,
    filter: {}
}

export const productSlice = createSlice({
    name: 'products',
    initialState: dataState,
    reducers: {
        fetchProducts(state, action) {
            return action.payload
        },
        filterProductsByPrice(state, action) {
            return action.payload
        }
    }
})

export const { fetchProducts, filterProductsByPrice }
    = productSlice.actions

export default productSlice.reducer

// Each list request gets a number; only the newest one may write to the store. Otherwise a
// slow answer for the previous category (or filter) could arrive last and replace the list.
let latestRequest = 0

const loadProducts = (action, params, prevData = {}) => {
    const { category, offset, ...filter } = params
    return async (dispatch, getState) => {
        const request = ++latestRequest
        const loadingMore = Object.keys(prevData).length > 0
        const before = getState().products
        // "Load more" keeps showing the known total while the next page loads.
        const keepTotal = loadingMore ? before.total : null
        dispatch(action({
            ...dataState, category, data: prevData, total: keepTotal, isFetching: true
        }))
        const query = new URLSearchParams(
            Object.entries(params).filter(([, v]) => v !== null && v !== undefined && v !== '')
        )
        try {
            const { products, nextOffset, endOfData, total } = await api(`/api/products?${query}`)
            if (request !== latestRequest) return
            const result = {}
            products.forEach(product => { result[product.pid] = product })
            dispatch(action({
                ...dataState,
                category,
                isLoading: false,
                isFetching: false,
                isLoaded: true,
                data: { ...prevData, ...result },
                lastVisible: nextOffset,
                total: total ?? null,
                endOfData,
                filter
            }))
        } catch (e) {
            if (request !== latestRequest) return
            // A failed "Load more" keeps the pieces already shown, so the shopper can try again.
            if (loadingMore) {
                toast.error('Couldn\'t load more pieces. Check your connection and try again.')
                dispatch(action({ ...before, data: prevData, isLoading: false, isFetching: false }))
                return
            }
            dispatch(action({
                ...dataState,
                category,
                isLoading: false,
                isFetching: false,
                error: e.message,
                data: null
            }))
        }
    }
}

// The store's shape for a first page of products built into a page ({ category, products,
// total, nextOffset, endOfData }, as listProducts returns it), unfiltered.
export const listFromPage = ({ category, products, total, nextOffset, endOfData }) => ({
    ...dataState,
    category,
    isLoading: false,
    isFetching: false,
    isLoaded: true,
    data: Object.fromEntries(products.map(p => [p.pid, p])),
    lastVisible: nextOffset,
    total: total ?? null,
    endOfData,
    filter: {}
})

// "Showing 20 of 486 pieces", or "486 pieces" once all are shown.
export const countLabel = (shown, total) => {
    const all = total ?? shown
    const noun = all === 1 ? 'piece' : 'pieces'
    return shown < all ? `Showing ${shown} of ${all} ${noun}` : `${all} ${noun}`
}

// True when the store already holds the first page (or more) of this list (and collection tag),
// unfiltered: a colour or price filter from an earlier visit doesn't count as the whole list.
const FILTER_KEYS = ['color', 'minPrice', 'maxPrice']
export const hasList = (state, category, subcategory) => state.isLoaded && !state.error
    && state.category === (category || '') && (state.filter?.subcategory || '') === (subcategory || '')
    && FILTER_KEYS.every(k => state.filter?.[k] === undefined || state.filter?.[k] === null || state.filter?.[k] === '')

export const getProducts = (path, prevData, lastVisible, filter = {}) =>
    loadProducts(fetchProducts, { category: path, ...filter, offset: lastVisible || 0 }, prevData || {})

// Filters always start from the first page of matching products.
export const getProductsByColor = (path, color) =>
    loadProducts(fetchProducts, { category: path, color })

export const getProductsByPrice = (path, minPrice, maxPrice) =>
    loadProducts(filterProductsByPrice, { category: path, minPrice, maxPrice, offset: 0 })
