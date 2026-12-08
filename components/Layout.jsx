import { Box } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import Footer from './footer/Footer'
import Meta from './meta/Meta'
import Navbar from './nav/Navbar'
import FreeDeliveryNotice from './FreeDeliveryNotice'
import AnnouncementBar from './AnnouncementBar'
import AuthTopBar from './auth/AuthTopBar'

const Layout = ({ children }) => {
    const router = useRouter()
    const authPage = router.route === '/login' || router.route === '/signup'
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
                    bg={'bg.surface'}>
                    <Navbar />
                </Box>
            }

            <Meta />
            <Box
                as={'main'}
                zIndex={'base'}
                overflowX={'hidden'}>
                {children}
            </Box>

            {!authPage &&
                <Box
                    as={'footer'}>
                    <Footer />
                </Box>
            }

            <FreeDeliveryNotice />
        </>
    )
}

export default Layout
