import { combineReducers, configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage'
import persistReducer from 'redux-persist/lib/persistReducer';
import persistStore from 'redux-persist/lib/persistStore';

import sessionReducer, { refreshSession, signedOut } from './sessionReducer';
import productsReducer from './productsReducer';
import productReducer from './productReducer';
import cartReducer from './cartReducer';
import wishlistReducer from './wishlistReducer';
import orderReducer from './orderReducer';
import searchReducer from './searchReducer';

const persistSessionConfig = {
    key: 'session',
    storage
}

const combinedReducers = combineReducers({
    session: persistReducer(persistSessionConfig, sessionReducer),
    products: productsReducer,
    product: productReducer,
    cart: cartReducer,
    order: orderReducer,
    wishlist: wishlistReducer,
    search: searchReducer
})

// Logging out empties every slice, and leaves the session signed out (not "still checking",
// which would keep pages waiting). _persist is kept so the signed-out session is saved
// and later logins in the same tab are remembered.
const rootReducer = (state, action) => {
    if (action.type === 'app/logout') {
        const session = state?.session
        state = { session: { ...signedOut, version: (session?.version || 0) + 1, _persist: session?._persist } }
    }
    return combinedReducers(state, action)
}

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: false
    })
})

// After the saved session is restored, re-check it against the server cookie
// so the cart, wishlist and admin flag are current.
export const persistor = persistStore(store, null, () => {
    if (typeof window !== 'undefined') store.dispatch(refreshSession())
})
