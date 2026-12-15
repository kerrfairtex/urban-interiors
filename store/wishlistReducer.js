import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { api } from "../utils/api";
import { setWishlist } from "./sessionReducer";

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        info: '',
        wishlist: []
    },
    reducers: {
        addItemToWishlist(state, action) {
            return {
                info: action.payload.info,
                wishlist: action.payload.items
            }
        },
        removeItemFromWishlist(state, action) {
            return {
                info: action.payload.info,
                wishlist: action.payload.items
            }
        }
    }
})

export const { addItemToWishlist, removeItemFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer

export const addToWishlist = (productId, wishlist = []) => {
    return async (dispatch) => {
        if (wishlist.includes(productId)) {
            toast.info('Item already exists in wishlist')
            dispatch(addItemToWishlist({ info: 'FAIL', items: wishlist }))
            return
        }
        try {
            const { wishlist: items } = await api('/api/wishlist', {
                method: 'POST', body: { action: 'add', productId }
            })
            dispatch(setWishlist(items))
            toast.success('Item has been added to wishlist')
            dispatch(addItemToWishlist({ info: 'ADD', items }))
        } catch (e) {
            if (e.status === 409) {
                toast.info('Item already exists in wishlist')
                dispatch(addItemToWishlist({ info: 'FAIL', items: wishlist }))
            }
            else toast.error(e.message)
        }
    }
}

export const deleteFromWishlist = (productId) => {
    return async (dispatch) => {
        try {
            const { wishlist: items } = await api('/api/wishlist', {
                method: 'POST', body: { action: 'remove', productId }
            })
            dispatch(setWishlist(items))
            toast.info('Item has been removed from wishlist')
            dispatch(removeItemFromWishlist({ info: 'DELETE', items }))
        } catch (e) {
            toast.error(e.message)
        }
    }
}
