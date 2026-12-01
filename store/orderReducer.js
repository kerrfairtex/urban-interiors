import { createSlice } from "@reduxjs/toolkit"
import { toast } from "react-toastify"
import { api } from "../utils/api"
import { setCart } from "./sessionReducer"

const dataState = {
    isLoading: true,
    isFetching: false,
    isLoaded: false,
    error: null,
    data: {}
}

const orderSlice = createSlice({
    name: 'orders',
    initialState: dataState,
    reducers: {
        fetchOrders(state, action) {
            return action.payload
        },
        createOrder(state, action) {
            return action.payload
        },
        updateStatus(state, action) {
            const updated = action.payload
            if (Array.isArray(state.data)) {
                const i = state.data.findIndex(o => o.orderId === updated.orderId)
                if (i !== -1) state.data[i] = updated
            }
        }
    }
})

export const { fetchOrders, createOrder, updateStatus } = orderSlice.actions

export default orderSlice.reducer

const loadOrders = (path) => {
    return async (dispatch) => {
        dispatch(fetchOrders({
            ...dataState, isFetching: true
        }))
        try {
            const { orders } = await api(path)
            dispatch(fetchOrders({
                ...dataState,
                isLoading: false,
                isFetching: false,
                isLoaded: true,
                data: orders
            }))
        } catch (e) {
            dispatch(fetchOrders({
                ...dataState,
                isLoading: false,
                isFetching: false,
                isLoaded: true,
                error: e.message,
                data: null
            }))
        }
    }
}

export const retrieveOrders = () => loadOrders('/api/orders')

export const retrieveAllOrders = () => loadOrders('/api/admin/orders')

// Places an order from the signed-in user's cart. Resolves to the order, or null on failure.
export const addOrder = (userInfo) => {
    return async (dispatch) => {
        dispatch(createOrder({
            ...dataState, isFetching: true
        }))
        try {
            const { order, cart } = await api('/api/orders', { method: 'POST', body: userInfo })
            dispatch(setCart(cart))
            dispatch(createOrder({
                ...dataState,
                isLoading: false,
                isFetching: false,
                isLoaded: true,
                data: order
            }))
            return order
        } catch (e) {
            toast.error(e.message)
            dispatch(createOrder({
                ...dataState,
                isLoading: false,
                isFetching: false,
                error: e.message,
                data: {}
            }))
            return null
        }
    }
}

// Sets an order's status and adds an optional note the customer sees when tracking.
// Resolves to true on success.
export const updateOrderStatus = (orderId, status, note = '') => {
    return async (dispatch) => {
        try {
            const { order } = await api('/api/admin/orders', { method: 'PATCH', body: { orderId, status, note } })
            dispatch(updateStatus(order))
            toast.info('Order has been updated')
            return true
        } catch (e) {
            toast.error('Order failed to update')
            return false
        }
    }
}

// The customer cancels their own order (only while it is still "Order placed").
// Resolves to true on success; shows the reason on failure.
export const cancelOrder = (orderId, reason, details = '') => {
    return async (dispatch) => {
        try {
            const { order } = await api('/api/orders', { method: 'PATCH', body: { orderId, action: 'cancel', reason, details } })
            dispatch(updateStatus(order))
            toast.info(`Order ${order.ref} has been cancelled`)
            return true
        } catch (e) {
            toast.error(e.message)
            // The order may have moved on in the meantime; show its current state.
            dispatch(retrieveOrders())
            return false
        }
    }
}
