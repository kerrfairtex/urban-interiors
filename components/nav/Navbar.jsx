import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Avatar, Box, Button, Circle, Divider, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay, Flex, HStack, IconButton, Link, Select, Text, Tooltip, useBreakpointValue, useDisclosure, VStack } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import { AngularLogo, CaretLeft, List, MagnifyingGlass, ShoppingCart, SignOut, User, X } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from '../../store/logoutReducer'

import SearchBox from './SearchBox'
import TabBar from './TabBar'
import InstallApp from './InstallApp'
import ThemeToggle from './ThemeToggle'
import { useCategories } from '../../utils/categories'
import { authHref } from '../../utils/authReturn'

// The row under the logo: shop collections, so visitors see them without scrolling.
// `tag` matches the ?tag= the shop page reads (pages/products.jsx).
const TOP_LINKS = [
    { href: '/products', label: 'Shop' },
    { href: '/products?tag=popular', label: 'Popular', tag: 'popular' },
    { href: '/products?tag=our-picks', label: 'Our picks', tag: 'our-picks' },
    { href: '/products?tag=on-sale', label: 'On sale', tag: 'on-sale' },
    { href: '/products?tag=new-arrivals', label: 'New arrivals', tag: 'new-arrivals' }
]

// Pages about the shop, in the menu (☰).
const MENU_PAGES = [['/about', 'About'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]

// Phones: pages reached from the bottom tab bar have no back arrow; the rest do.
const TAB_ROOTS = ['/', '/products', '/wishlist', '/cart', '/admin', '/offline']

// Where the back arrow goes when the visitor arrived straight on this page (a shared link),
// so there's no earlier page in the app to return to.
const parentOf = (router) => {
    if (router.pathname === '/[products]/[product]') return `/${router.query.products}`
    if (router.pathname === '/[products]') return '/products'
    return '/'
}

// Set after the first move between pages, so the back arrow knows it can go back.
let movedInApp = false

const Navbar = () => {
    const CATEGORIES = useCategories()
    const router = useRouter()
    const auth = useSelector(state => state.session.profile)
    const cart = useSelector((state) => state.session.profile.cart)
    const dispatch = useDispatch()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const menuRef = useRef()
    const [searchOpen, setSearchOpen] = useState(false)
    // Phones: the menu slides up from the bottom like an app's sheet. Wide screens: from the right.
    const menuPlacement = useBreakpointValue({ base: 'bottom', lg: 'right' }) || 'right'
    const showBack = !TAB_ROOTS.includes(router.pathname)

    // Close the menu and the phone search when a link opens another page.
    useEffect(() => {
        const closeAll = () => { onClose(); setSearchOpen(false) }
        const moved = () => { movedInApp = true }
        router.events.on('routeChangeStart', closeAll)
        router.events.on('routeChangeComplete', moved)
        return () => {
            router.events.off('routeChangeStart', closeAll)
            router.events.off('routeChangeComplete', moved)
        }
    }, [router.events, onClose])

    const goBack = () => (movedInApp ? router.back() : router.push(parentOf(router)))

    const pageLinks = (
        <VStack alignItems={'start'} w={'full'} spacing={3} pt={2}>
            {MENU_PAGES.map(([href, label]) => (
                <Link key={href} as={NextLink} href={href} fontWeight={'medium'}
                    color={router.pathname === href ? 'accent.text' : 'text.primary'}
                    aria-current={router.pathname === href ? 'page' : undefined}>
                    {label}
                </Link>
            ))}
            <Box w={'full'} pt={3}><InstallApp /></Box>
        </VStack>
    )

    return (
        <Flex
            as={'nav'}
            paddingX={{ base: 5, md: 8, lg: 12 }}
            paddingY={{ base: 3, lg: 4 }}
            borderBottomWidth={'1px'}
            borderColor={'border.default'}
            flexDirection={'column'}>
            <Flex
                justifyContent={'space-between'}
                alignItems={'center'}>

                {showBack &&
                    <IconButton
                        aria-label={'Back'}
                        variant={'ghost'}
                        color={'text.primary'}
                        marginStart={-3}
                        marginEnd={1}
                        display={{ base: 'inline-flex', lg: 'none' }}
                        icon={<CaretLeft size={24} weight={'bold'} />}
                        onClick={goBack} />}

                <HStack
                    flex={{ base: 1, lg: 'initial' }}
                    spacing={{ base: 2, md: 3 }}
                    alignItems={'center'}
                    flexShrink={0}
                    role={'group'}
                    cursor={'pointer'}
                    onClick={() => router.replace('/')}>
                    <Text
                        fontFamily={'heading'}
                        fontWeight={700}
                        fontSize={{ base: 'xl', md: '2xl' }}
                        letterSpacing={'-0.01em'}
                        lineHeight={1}
                        textColor={'text.primary'}
                        transition={'color .2s'}
                        _groupHover={{ color: 'accent.text' }}>
                        Ka Elton Furniture
                    </Text>
                </HStack>

                <SearchBox
                    width={'40%'}
                    m={'auto'}
                    position={'absolute'}
                    top={3}
                    left={0}
                    right={0}
                    display={{ base: 'none', lg: 'block' }}
                    buttonProps={{ wrapper: { mr: '1.8rem' }, button: { paddingX: 12, fontSize: 'md' } }} />

                <HStack
                    justifyContent={'center'}
                    alignItems={'center'}
                    display={{ base: 'none', lg: 'flex' }}>
                    {
                        auth.isEmpty ?
                            <HStack spacing={4}>
                                <Button
                                    variant={'ghost'}
                                    paddingX={2}
                                    onClick={() => router.push(authHref('login', { next: router.asPath }))}>
                                    Log in
                                </Button>
                                <Button
                                    variant={'secondary'}
                                    size={'sm'}
                                    height={10}
                                    onClick={() => router.push(authHref('signup', { next: router.asPath }))}>
                                    Sign up
                                </Button>
                            </HStack>
                            :
                            <>
                                {auth.isAdmin &&
                                    <IconButton
                                        aria-label={'admin'}
                                        bg={'bg.muted'}
                                        color={'text.primary'}
                                        variant={'ghost'}
                                        icon={
                                            <Tooltip
                                                hasArrow
                                                label={'Admin'}
                                                placement={'bottom'}
                                                textColor={'white'}
                                                bgColor={'bg.inverse'}>
                                                <AngularLogo size={24} weight={'regular'} />
                                            </Tooltip>
                                        }
                                        _hover={{
                                            color: 'accent.text'
                                        }}
                                        onClick={() => router.push('/admin')} />
                                }

                                <IconButton
                                    aria-label={'account'}
                                    bg={'bg.muted'}
                                    color={'text.primary'}
                                    variant={'ghost'}
                                    icon={
                                        <Tooltip
                                            hasArrow
                                            label={'Account'}
                                            placement={'bottom'}
                                            textColor={'white'}
                                            bgColor={'bg.inverse'}>
                                            <User size={24} weight={'regular'} />
                                        </Tooltip>
                                    }
                                    _hover={{
                                        color: 'accent.text'
                                    }}
                                    onClick={onOpen} />
                            </>
                    }

                    <ThemeToggle />

                    <Box
                        position={'relative'}>
                        <IconButton
                            aria-label={'shopping cart'}
                            bg={'bg.muted'}
                            color={'text.primary'}
                            variant={'ghost'}
                            icon={
                                <Tooltip
                                    hasArrow
                                    label={'Cart'}
                                    placement={'bottom'}
                                    textColor={'white'}
                                    bgColor={'bg.inverse'}>
                                    <ShoppingCart size={24} weight={'regular'} alt={''} />
                                </Tooltip>
                            }
                            _hover={{
                                color: 'accent.text'
                            }}
                            onClick={() => router.push('/cart')} />

                        {
                            cart && cart.totalItems > 0 &&
                            <Circle
                                size='16px'
                                bg='accent.solid'
                                color='white'
                                position={'absolute'}
                                top={1}
                                right={1}>

                                <Text
                                    fontSize={'xs'}
                                    fontWeight={'medium'}>
                                    {cart ? cart.totalItems : 0}
                                </Text>
                            </Circle>
                        }
                    </Box>

                    <IconButton
                        ref={menuRef}
                        aria-label={'Open menu'}
                        bg={'bg.muted'}
                        color={'text.primary'}
                        variant={'ghost'}
                        icon={
                            <Tooltip
                                hasArrow
                                label={'Menu'}
                                placement={'bottom'}
                                textColor={'white'}
                                bgColor={'bg.inverse'}>
                                <List size={24} weight={'regular'} alt={''} />
                            </Tooltip>
                        }
                        _hover={{
                            color: 'accent.text'
                        }}
                        onClick={onOpen} />
                </HStack>

                <Drawer
                    isOpen={isOpen}
                    placement={menuPlacement}
                    onClose={onClose}
                    finalFocusRef={menuRef}>
                    <DrawerOverlay />
                    <DrawerContent
                        {...(menuPlacement === 'bottom' ? {
                            borderTopRadius: '2xl',
                            maxHeight: '88vh',
                            paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)'
                        } : {})}>
                        {menuPlacement === 'bottom' &&
                            <Box alignSelf={'center'} width={10} height={1} rounded={'full'} bg={'border.strong'} marginTop={2} aria-hidden />}
                        <DrawerCloseButton />
                        <DrawerHeader fontFamily={'heading'} fontWeight={700}>Ka Elton Furniture</DrawerHeader>

                        <DrawerBody>
                            {
                                auth.isEmpty ?
                                    <VStack
                                        w={'full'}
                                        h={'full'}
                                        justifyContent={'center'}>
                                        <Text
                                            fontFamily={'heading'}
                                            fontSize={'3xl'}
                                            fontWeight={700}>
                                            Get started
                                        </Text>
                                        <Button
                                            w={'100%'}
                                            mt={8}
                                            onClick={() => router.push(authHref('signup', { next: router.asPath }))}>
                                            Sign up
                                        </Button>
                                        <Button
                                            variant={'secondary'}
                                            w={'100%'}
                                            py={6}
                                            fontSize={'md'}
                                            onClick={() => router.push(authHref('login', { next: router.asPath }))}>
                                            Log in
                                        </Button>
                                        <Divider pt={4} />
                                        {pageLinks}
                                    </VStack>
                                    :
                                    <VStack>
                                        <Flex
                                            flexDirection={'column'}
                                            alignItems={'center'}
                                            mb={4}>
                                            <Avatar name={auth.displayName} src={auth.avatarUrl} />
                                            <Text
                                                fontWeight={'medium'}>
                                                {auth.displayName}
                                            </Text>
                                            <Text
                                                fontWeight={'normal'}
                                                fontSize={'sm'}>
                                                {auth.email}
                                            </Text>
                                        </Flex>
                                        <Accordion allowToggle w={'full'}>
                                            <AccordionItem fontSize={'sm'}>
                                                <h2>
                                                    <AccordionButton>
                                                        <Text fontWeight={'medium'} flex='1' textAlign='left'>
                                                            Category
                                                        </Text>
                                                        <AccordionIcon />
                                                    </AccordionButton>
                                                </h2>
                                                <AccordionPanel>
                                                    <VStack alignItems={'start'}>
                                                        {CATEGORIES.map(c => (
                                                            <Link
                                                                key={c.slug}
                                                                as={NextLink}
                                                                href={`/${c.slug}`}>
                                                                {c.title}
                                                            </Link>
                                                        ))}
                                                    </VStack>
                                                </AccordionPanel>
                                            </AccordionItem>
                                        </Accordion>

                                        <Accordion defaultIndex={[0]} allowToggle w={'full'}>
                                            <AccordionItem fontSize={'sm'}>
                                                <h2>
                                                    <AccordionButton>
                                                        <Text fontWeight={'medium'} flex='1' textAlign='left'>
                                                            Account
                                                        </Text>
                                                        <AccordionIcon />
                                                    </AccordionButton>
                                                </h2>
                                                <AccordionPanel pb={4}>
                                                    <VStack alignItems={'start'}>
                                                        {auth.isAdmin &&
                                                            <Link
                                                                as={NextLink}
                                                                href={'/admin'}
                                                                fontWeight={'semibold'}
                                                                color={'accent.text'}>
                                                                Admin dashboard
                                                            </Link>}
                                                        <Link
                                                            as={NextLink}
                                                            href={'/wishlist'}>
                                                            Wishlist
                                                        </Link>

                                                        <Link
                                                            as={NextLink}
                                                            href={'/orders'}>
                                                            Orders
                                                        </Link>
                                                    </VStack>

                                                    <Button
                                                        w={'100%'}
                                                        mt={8}
                                                        py={5}
                                                        display={{ base: 'inline-flex', lg: 'none' }}
                                                        onClick={() => {
                                                            onClose()
                                                            router.push('/cart')
                                                        }}>
                                                        Cart
                                                    </Button>

                                                    <Button
                                                        variant={'ghost'}
                                                        w={'100%'}
                                                        mt={4}
                                                        py={5}
                                                        textColor={'danger.text'}
                                                        borderWidth={'1px'}
                                                        borderColor={'border.default'}
                                                        leftIcon={<SignOut size={22} />}
                                                        onClick={async () => {
                                                            if (await dispatch(signOut())) router.replace('/')
                                                        }}>
                                                        Log out
                                                    </Button>
                                                </AccordionPanel>
                                            </AccordionItem>
                                        </Accordion>

                                        <Box w={'full'} px={4} pt={2}>
                                            {pageLinks}
                                        </Box>
                                    </VStack>
                            }
                        </DrawerBody>

                    </DrawerContent>
                </Drawer>

                {/* Phones and tablets: search and the light/dark switch. Cart, saved pieces and the
                    menu are in the tab bar along the bottom. */}
                <HStack spacing={1} display={{ base: 'flex', lg: 'none' }}>
                    <IconButton
                        aria-label={searchOpen ? 'Close search' : 'Search'}
                        aria-expanded={searchOpen}
                        variant={'ghost'}
                        color={'text.primary'}
                        icon={searchOpen ? <X size={22} /> : <MagnifyingGlass size={22} />}
                        onClick={() => setSearchOpen(o => !o)} />
                    <ThemeToggle size={'md'} bg={'transparent'} />
                </HStack>
            </Flex>

            {/* Shop collections: a row under the logo; scrolls sideways on small screens. */}
            <HStack as={'ul'} listStyleType={'none'} spacing={{ base: 5, md: 7 }} mt={{ base: 3, lg: 4 }} overflowX={'auto'}
                fontSize={'sm'} fontWeight={'bold'} whiteSpace={'nowrap'} aria-label={'Shop collections'}>
                {TOP_LINKS.map(({ href, label, tag }) => {
                    const current = router.pathname === '/products' && (router.query.tag || undefined) === tag
                    return (
                        <Box as={'li'} key={href}>
                            <Link as={NextLink} href={href} paddingY={1} display={'inline-block'}
                                color={current ? 'accent.text' : 'text.secondary'}
                                borderBottomWidth={2} borderColor={current ? 'accent.solid' : 'transparent'}
                                aria-current={current ? 'page' : undefined}
                                _hover={{ color: 'accent.text', textDecoration: 'none' }}>
                                {label}
                            </Link>
                        </Box>
                    )
                })}
            </HStack>

            {searchOpen &&
                <SearchBox
                    width={'full'}
                    mt={3}
                    autoFocus
                    display={{ base: 'block', lg: 'none' }}
                    buttonProps={{ wrapper: { mr: '1.3rem' }, button: { paddingX: 10 } }} />}

            <TabBar onAccount={onOpen} accountOpen={isOpen} />
        </Flex>
    )
}

export default Navbar
