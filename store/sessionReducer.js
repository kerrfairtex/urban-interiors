import { createSlice } from '@reduxjs/toolkit'
import { api } from '../utils/api'

// Keeps the same shape the UI used with react-redux-firebase:
// state.session.auth.{uid,isEmpty,isLoaded} and state.session.profile.{displayName,email,cart,wishlist,isEmpty,isAdmin}
export const signedOut = {
    auth: { uid: null, isEmpty: true, isLoaded: true },
    profile: { isEmpty: true, isLoaded: true }
}

const fromProfile = (profile) => profile ? {
    auth: { uid: profile.uid, isEmpty: false, isLoaded: true },
    profile: { ...profile, isEmpty: false, isLoaded: true }
} : signedOut

const sessionSlice = createSlice({
    name: 'session',
    initialState: {
        auth: { uid: null, isEmpty: true, isLoaded: false },
        profile: { isEmpty: true, isLoaded: false }
    },
    // version goes up on every change to who is signed in or their cart/wishlist, so a slow
    // page-load check (refreshSession) can tell that something newer has happened since.
    reducers: {
        setProfile(state, action) {
            return { ...fromProfile(action.payload), version: (state.version || 0) + 1 }
        },
        setCart(state, action) {
            state.profile.cart = action.payload
            state.version = (state.version || 0) + 1
        },
        setWishlist(state, action) {
            state.profile.wishlist = action.payload
            state.version = (state.version || 0) + 1
        },
        // true when the last check against the server failed (network/server error),
        // so pages waiting on the session can offer a retry instead of staying blank.
        setSessionCheckFailed(state, action) {
            state.profile.checkFailed = action.payload
        }
    }
})

export const { setProfile, setCart, setWishlist, setSessionCheckFailed } = sessionSlice.actions
export default sessionSlice.reducer

// Re-reads the session from the server cookie (e.g. on page load).
export const refreshSession = () => async (dispatch, getState) => {
    dispatch(setSessionCheckFailed(false))
    const startedAt = getState().session.version || 0
    try {
        const { profile } = await api('/api/auth/me')
        // A login, logout or cart change finished while this was on its way: that is newer.
        if ((getState().session.version || 0) !== startedAt) return
        dispatch(setProfile(profile))
    } catch (e) {
        // Network/server error: keep whatever we had, but flag it.
        dispatch(setSessionCheckFailed(true))
    }
}

export const login = (email, password) => async (dispatch) => {
    const { profile } = await api('/api/auth/login', { method: 'POST', body: { email, password } })
    dispatch(setProfile(profile))
    return profile
}

export const signup = (fullname, email, password) => async (dispatch) => {
    const { profile } = await api('/api/auth/signup', { method: 'POST', body: { fullname, email, password } })
    dispatch(setProfile(profile))
    return profile
}
