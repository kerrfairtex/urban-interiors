import { Button, Text, VStack } from '@chakra-ui/react'
import { WifiSlash } from 'phosphor-react'

import Meta from '../components/meta/Meta'

// Shown by the service worker (public/sw.js) when there's no connection and no saved copy
// of the page. Pages already opened once still work offline from their saved copy.
const Offline = () => (
    <VStack minHeight={'60vh'} justifyContent={'center'} spacing={4} paddingX={6} textAlign={'center'}>
        <Meta title={'You’re offline | Ka Elton Furniture'} />
        <WifiSlash size={48} weight={'light'} aria-hidden />
        <Text as={'h1'} fontFamily={'heading'} fontWeight={700} fontSize={'2xl'} color={'text.primary'}>
            You’re offline
        </Text>
        <Text color={'text.secondary'} maxWidth={'sm'}>
            This page needs a connection. Pages you’ve opened before still work, and your cart is
            saved for when you’re back online.
        </Text>
        <Button colorScheme={'brand'} textTransform={'none'} onClick={() => window.location.reload()}>
            Try again
        </Button>
    </VStack>
)

export default Offline
