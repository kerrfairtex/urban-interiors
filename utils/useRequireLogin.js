// For pages that need a signed-in customer. The page is sent from the server before
// the browser has restored the session, so wait for it before deciding: true once a
// signed-in user is known; sends signed-out visitors to /signup, and back here after.
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { authHref } from './authReturn'

export const useRequireLogin = () => {
    const router = useRouter()
    const auth = useSelector((state) => state.session.auth)
    const signedOut = auth.isLoaded && auth.isEmpty
    useEffect(() => {
        if (signedOut) router.replace(authHref('signup', { next: router.asPath, reason: router.pathname === '/checkout' ? 'checkout' : 'account' }))
    }, [signedOut])
    return auth.isLoaded && !auth.isEmpty
}
