// Phones and tablets: the app-style bar along the bottom of the screen (Home, Shop, Saved,
// Cart, Account), like an installed app. Wide screens keep the links in the top bar instead.
// Account opens the menu sheet (sign in, orders, categories, install the app).
import { Box, Circle, Flex, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { Heart, House, Storefront, ShoppingCart, UserCircle } from 'phosphor-react'
import { useSelector } from 'react-redux'

const isShop = (path) => path === '/products' || path === '/[products]' || path === '/[products]/[product]'

const Tab = ({ href, onClick, label, Icon, active, badge }) => (
    <Flex
        as={href ? NextLink : 'button'}
        href={href}
        type={href ? undefined : 'button'}
        onClick={onClick}
        aria-label={badge ? `${label}, ${badge} item${badge === 1 ? '' : 's'}` : label}
        aria-current={active ? 'page' : undefined}
        flex={1}
        direction={'column'}
        alignItems={'center'}
        justifyContent={'center'}
        gap={'2px'}
        minHeight={'var(--tabbar-height)'}
        color={active ? 'accent.text' : 'text.secondary'}
        transition={'color .15s'}
        _active={{ transform: 'scale(.94)' }}
        sx={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}>
        <Box position={'relative'}>
            <Icon size={24} weight={active ? 'fill' : 'regular'} aria-hidden />
            {badge > 0 &&
                <Circle size={'18px'} bg={'accent.solid'} color={'white'} position={'absolute'} top={'-6px'} right={'-10px'}
                    fontSize={'10px'} fontWeight={'bold'} borderWidth={2} borderColor={'bg.surface'}>
                    {badge > 99 ? '99+' : badge}
                </Circle>}
        </Box>
        <Text fontSize={'11px'} fontWeight={active ? 'bold' : 'medium'} lineHeight={1.2}>{label}</Text>
    </Flex>
)

const TabBar = ({ onAccount, accountOpen }) => {
    const router = useRouter()
    const count = useSelector((state) => state.session.profile.cart?.totalItems || 0)
    const path = router.pathname
    // Not during checkout: the page's own buttons lead the way there.
    if (path === '/checkout') return null
    return (
        <Flex
            as={'nav'}
            aria-label={'App'}
            display={{ base: 'flex', lg: 'none' }}
            position={'fixed'}
            left={0}
            right={0}
            bottom={0}
            zIndex={'sticky'}
            bg={'bg.surface'}
            borderTopWidth={'1px'}
            borderColor={'border.default'}
            boxShadow={'0 -4px 16px rgba(43, 29, 20, 0.06)'}
            paddingBottom={'env(safe-area-inset-bottom)'}
            paddingX={'env(safe-area-inset-left)'}>
            <Tab href={'/'} label={'Home'} Icon={House} active={path === '/' && !accountOpen} />
            <Tab href={'/products'} label={'Shop'} Icon={Storefront} active={isShop(path) && !accountOpen} />
            <Tab href={'/wishlist'} label={'Saved'} Icon={Heart} active={path === '/wishlist' && !accountOpen} />
            <Tab href={'/cart'} label={'Cart'} Icon={ShoppingCart} active={path === '/cart' && !accountOpen} badge={count} />
            <Tab onClick={onAccount} label={'Account'} Icon={UserCircle} active={accountOpen || path === '/orders' || path === '/admin'} />
        </Flex>
    )
}

export default TabBar
