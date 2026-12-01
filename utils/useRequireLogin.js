// For pages that need a signed-in customer. The page is sent from the server before
// the browser has restored the session, so wait for it before deciding: true once a
// signed-in user is known; sends signed-out visitors to /signup.
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const useRequireLogin = () => {
    const router = useRouter()
    const auth = useSelector((state) => state.session.auth)
    const signedOut = auth.isLoaded && auth.isEmpty
    useEffect(() => {
        if (signedOut) router.replace('/signup')
    }, [signedOut])
    return auth.isLoaded && !auth.isEmpty
}
