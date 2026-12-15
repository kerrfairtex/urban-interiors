import { toast } from 'react-toastify'
import { api } from '../utils/api'

// Resolves to true once the server has ended the session. If that fails (no connection,
// server error) the visitor stays signed in and is told, rather than only looking signed
// out here while the server would still sign them back in, e.g. on a shared phone.
export const signOut = () => {
    return async (dispatch) => {
        try {
            await api('/api/auth/logout', { method: 'POST' })
        } catch (e) {
            toast.error('Could not log out. Check your connection and try again.')
            return false
        }
        localStorage.removeItem('PRODUCT_REF')
        // Resets every slice (see rootReducer in store.js).
        dispatch({ type: 'app/logout' })
        return true
    }
}
