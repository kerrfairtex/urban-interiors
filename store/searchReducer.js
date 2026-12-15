import { createSlice } from "@reduxjs/toolkit"
import { api } from "../utils/api"

const dataState = {
    isLoading: true,
    isFetching: false,
    isLoaded: false,
    error: null,
    data: []
}

export const searchSlice = createSlice({
    name: 'search',
    initialState: dataState,
    reducers: {
        search(state, action) {
            return action.payload
        }
    }
})

export const { search } = searchSlice.actions

export default searchSlice.reducer

// Only the newest search may show its results (an older, slower one can finish later).
let latestSearch = 0

export const searchProducts = (searchTerm) => {
    return async (dispatch) => {
        const request = ++latestSearch
        dispatch(search({
            ...dataState, isFetching: true
        }))
        try {
            const { products } = await api(`/api/search?q=${encodeURIComponent(searchTerm)}`)
            if (request !== latestSearch) return
            dispatch(search({
                ...dataState,
                isLoading: false,
                isFetching: false,
                isLoaded: true,
                data: products
            }))
        } catch (e) {
            if (request !== latestSearch) return
            dispatch(search({
                ...dataState,
                isLoading: false,
                isFetching: false,
                error: e.message,
                data: null
            }))
        }
    }
}
