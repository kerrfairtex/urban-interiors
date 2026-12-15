import { Box, keyframes, usePrefersReducedMotion } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import Footer from './footer/Footer'
import Meta from './meta/Meta'
import Navbar from './nav/Navbar'
import FreeDeliveryNotice from './FreeDeliveryNotice'
import AnnouncementBar from './AnnouncementBar'
import AuthTopBar from './auth/AuthTopBar'

// A short fade as each page appears, like moving between screens in an app. Opacity only,
// so scrolling back to the same spot and fixed bars are unaffected.
const appear = keyframes`from { opacity: 0.35; } to { opacity: 1; }`

const Layout = ({ children }) => {
    const router = useRouter()
    const reduceMotion = usePrefersReducedMotion()
    const authPage = router.route === '/login' || router.route === '/signup'
    // Phones: room under the page for the tab bar (components/nav/TabBar.jsx), which checkout hides.
    const tabBar = !authPage && router.route !== '/checkout'
    return (
        <>
            <AnnouncementBar />
            {authPage && <AuthTopBar />}
            {!authPage &&
                <Box
                    as={'header'}
                    position={'sticky'}
                    zIndex={'dropdown'}
                    top={0}
                    paddingTop={'env(safe-area-inset-top)'}
                    bg={'bg.surface'}>
                    <Navbar />
                </Box>
            }

            <Meta />
            <Box
                as={'main'}
                // Fades in again on a new page. Not keyed on ?query: pre-built pages read it only
                // after loading, which would otherwise restart the page.
                key={`${router.pathname}|${router.query.products || ''}|${router.query.product || ''}`}
                zIndex={'base'}
                // clip, not hidden: hides sideways overflow without stopping sticky bars inside pages.
                overflowX={'clip'}
                animation={reduceMotion ? undefined : `${appear} .22s ease-out`}>
                {children}
            </Box>

            {!authPage &&
                <Box
                    as={'footer'}>
                    <Footer />
                </Box>
            }

            {tabBar &&
                <Box display={{ base: 'block', lg: 'none' }} height={'calc(var(--tabbar-height) + env(safe-area-inset-bottom))'} aria-hidden />}

            <FreeDeliveryNotice />
        </>
    )
}

export default Layout
