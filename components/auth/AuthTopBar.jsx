// Slim bar on the sign-up and login pages, which have no menu: the shop's name and a way
// back to the page the visitor came from (or the shop).
import { Flex, Link, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { ArrowLeft } from 'phosphor-react'
import { safeNext } from '../../utils/authReturn'

const AuthTopBar = () => {
    const router = useRouter()
    const next = safeNext(router.query.next)
    return (
        <Flex as={'header'} alignItems={'center'} justifyContent={'space-between'} gap={3}
            paddingX={{ base: 4, md: 6 }} minH={'56px'} bg={'bg.surface'} borderBottomWidth={1} borderColor={'border.default'}>
            <Link as={NextLink} href={'/'} fontFamily={'heading'} fontWeight={700} fontSize={'lg'} color={'text.primary'}
                display={'inline-flex'} alignItems={'center'} minH={'44px'} _hover={{ textDecoration: 'none' }}>
                Ka Elton Furniture
            </Link>
            <Link as={NextLink} href={next || '/'} display={'inline-flex'} alignItems={'center'} gap={1.5} minH={'44px'} paddingX={1}
                fontSize={'sm'} fontWeight={'medium'} color={'accent.text'}>
                <ArrowLeft size={16} weight={'bold'} aria-hidden />
                <Text as={'span'}>{next ? 'Back' : 'Back to shop'}</Text>
            </Link>
        </Flex>
    )
}

export default AuthTopBar
