import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Avatar, Box, Button, Circle, Divider, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay, Flex, HStack, IconButton, Input, InputGroup, InputLeftElement, InputRightElement, Link, Select, Spinner, Text, Tooltip, useDisclosure, VStack } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import Image from 'next/image'
import { AngularLogo, List, MagnifyingGlass, ShoppingCart, SignOut, User } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { connect, useDispatch, useSelector } from 'react-redux'
import { signOut } from '../../store/logoutReducer'

import { searchProducts } from '../../store/searchReducer'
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

const Navbar = ({ search }) => {
    const CATEGORIES = useCategories()
    const router = useRouter()
    const auth = useSelector(state => state.session.profile)
    const cart = useSelector((state) => state.session.profile.cart)
    const dispatch = useDispatch()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const menuRef = useRef()
    const inputRef = useRef(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [showHint, setShowHint] = useState(false)
    const { isLoading, isFetching, isLoaded, error, data }
        = useSelector((state) => state.search)

    // Close the menu when a link in it opens another page.
    useEffect(() => {
        router.events.on('routeChangeStart', onClose)
        return () => router.events.off('routeChangeStart', onClose)
    }, [router.events, onClose])

    const pageLinks = (
        <VStack alignItems={'start'} w={'full'} spacing={3} pt={2}>
            {MENU_PAGES.map(([href, label]) => (
                <Link key={href} as={NextLink} href={href} fontWeight={'medium'}
                    color={router.pathname === href ? 'accent.text' : 'text.primary'}
                    aria-current={router.pathname === href ? 'page' : undefined}>
                    {label}
                </Link>
            ))}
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

                <HStack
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

                <InputGroup
                    size={'lg'}
                    width={'40%'}
                    m={'auto'}
                    position={'absolute'}
                    top={3}
                    left={0}
                    right={0}
                    display={{ base: 'none', lg: 'block' }}>
                    <InputLeftElement>
                        <MagnifyingGlass size={20} weight={'regular'} />
                    </InputLeftElement>
                    <Input
                        ref={inputRef}
                        placeholder={'Search entire store here'}
                        fontSize={{ base: 'md', md: 'sm' }}
                        _placeholder={{ fontSize: { base: 'md', md: 'sm' } }}
                        focusBorderColor={'accent.solid'}
                        variant={'filled'}
                        value={searchTerm}
                        onFocus={(e) => setShowHint(true)}
                        onBlur={(e) => {
                            // !!!!!!! HACK !!!!!!!!!
                            setTimeout(() => {
                                setShowHint(false)
                            }, 60)
                        }}
                        onChange={(e) => {
                            setSearchTerm((prevTerm) => {
                                const newSearchTerm = e.target.value
                                if (prevTerm.trim() !== newSearchTerm.trim() && newSearchTerm.length > 1) {
                                    setTimeout(() => {
                                        search(newSearchTerm.toLowerCase().trim())
                                    }, 900)
                                }
                                return newSearchTerm
                            })
                        }}
                    />
                    <InputRightElement mr={'1.8rem'}>
                        <Button size={'sm'} paddingX={12} paddingY={'5'} fontSize={'md'}
                            onClick={() => search(searchTerm.toLowerCase().trim())}>
                            Search
                        </Button>
                    </InputRightElement>

                    {
                        showHint &&
                        <Box
                            bg={'bg.emphasis'}
                            rounded={'md'}
                            maxH={'70vh'}>
                            {
                                isFetching ?
                                    <Flex
                                        px={3}
                                        py={2}
                                        justifyContent={'center'}
                                        alignItems={'center'}>
                                        <Spinner />
                                    </Flex>
                                    :
                                    data?.map((p, i) => (
                                        <Flex
                                            key={p.pid}
                                            flexDirection={'column'}
                                            _hover={{ cursor: 'pointer' }}
                                            onClick={() => {
                                                setSearchTerm('')
                                                setShowHint(false)
                                                localStorage.setItem('PRODUCT_REF', p.pid)
                                                router.push(`/${p.category}/${p.pid}`)
                                            }}>
                                            <Flex
                                                px={3}
                                                py={2}
                                                alignItems={'center'}
                                                w={'full'}>
                                                <Box
                                                    boxSize={'50px'}
                                                    rounded={'lg'}
                                                    position={'relative'}
                                                    overflow={'hidden'}
                                                    mr={3}>
                                                    <Image
                                                        src={p.images[0]}
                                                        alt={''}
                                                        fill
                                                    />
                                                </Box>
                                                <Text
                                                    fontWeight={'normal'}
                                                    fontSize={'sm'}>
                                                    {p.productName}
                                                </Text>
                                            </Flex>
                                            {/* {
                                            data?.length - 1 !== i &&
                                            <Divider height={'1px'} bgColor={'gray.400'} orientation={'horizontal'} />
                                        } */}
                                        </Flex>
                                    ))
                            }
                        </Box>
                    }
                </InputGroup>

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
                    placement={'right'}
                    onClose={onClose}
                    finalFocusRef={menuRef}>
                    <DrawerOverlay />
                    <DrawerContent>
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
                                                        onClick={() => {
                                                            dispatch(signOut())
                                                            router.replace('/')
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

                {/* Mobile: light/dark switch and the menu button */}
                <Box
                    position={'relative'}
                    alignItems={'center'}
                    gap={2}
                    display={{ base: 'flex', lg: 'none' }}>
                    <ThemeToggle size={'sm'} />
                    <IconButton
                        aria-label={'Open menu'}
                        color={'text.primary'}
                        variant={'ghost'}
                        justifyContent={'end'}
                        icon={
                            <Tooltip
                                hasArrow
                                label={'Menu'}
                                placement={'bottom'}
                                textColor={'white'}
                                bgColor={'bg.inverse'}>
                                <List size={28} weight={'regular'} alt={''} />
                            </Tooltip>
                        }
                        onClick={() => onOpen()} />

                    {
                        cart && cart.totalItems > 0 &&
                        <Circle
                            size='20px'
                            bg='accent.solid'
                            color='white'
                            position={'absolute'}
                            top={0}
                            right={-1}>

                            <Text
                                fontSize={'xs'}
                                fontWeight={'medium'}>
                                {cart ? cart.totalItems : 0}
                            </Text>
                        </Circle>
                    }
                </Box>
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

            <InputGroup
                size={'lg'}
                width={'full'}
                mt={4}
                display={{ base: 'block', lg: 'none' }}>
                <InputLeftElement>
                    <MagnifyingGlass size={20} weight={'regular'} />
                </InputLeftElement>
                <Input
                    ref={inputRef}
                    placeholder={'Search entire store here'}
                    fontSize={{ base: 'md', md: 'sm' }}
                    _placeholder={{ fontSize: { base: 'md', md: 'sm' } }}
                    focusBorderColor={'accent.solid'}
                    variant={'filled'}
                    value={searchTerm}
                    onFocus={(e) => setShowHint(true)}
                    onBlur={(e) => {
                        // !!!!!!! HACK !!!!!!!!!
                        setTimeout(() => {
                            setShowHint(false)
                        }, 60)
                    }}
                    onChange={(e) => {
                        setSearchTerm((prevTerm) => {
                            const newSearchTerm = e.target.value
                            if (prevTerm.trim() !== newSearchTerm.trim() && newSearchTerm.length > 1) {
                                setTimeout(() => {
                                    search(newSearchTerm.toLowerCase().trim())
                                }, 900)
                            }
                            return newSearchTerm
                        })
                    }}
                />
                <InputRightElement mr={'1.3rem'}>
                    <Button size={'sm'} paddingX={10} paddingY={'5'}
                        onClick={() => search(searchTerm.toLowerCase().trim())}>
                        Search
                    </Button>
                </InputRightElement>

                {
                    showHint &&
                    <Box
                        bg={'bg.emphasis'}
                        rounded={'md'}
                        maxH={'70vh'}>
                        {
                            isFetching ?
                                <Flex
                                    px={3}
                                    py={2}
                                    justifyContent={'center'}
                                    alignItems={'center'}>
                                    <Spinner />
                                </Flex>
                                :
                                data?.map((p, i) => (
                                    <Flex
                                        key={p.pid}
                                        flexDirection={'column'}
                                        _hover={{ cursor: 'pointer' }}
                                        onClick={() => {
                                            setSearchTerm('')
                                            setShowHint(false)
                                            localStorage.setItem('PRODUCT_REF', p.pid)
                                            router.push(`/${p.category}/${p.pid}`)
                                        }}>
                                        <Flex
                                            px={3}
                                            py={2}
                                            alignItems={'center'}
                                            w={'full'}>
                                            <Box
                                                boxSize={'50px'}
                                                rounded={'lg'}
                                                position={'relative'}
                                                overflow={'hidden'}
                                                mr={3}>
                                                <Image
                                                    src={p.images[0]}
                                                    alt={''}
                                                    fill
                                                />
                                            </Box>
                                            <Text
                                                fontWeight={'normal'}
                                                fontSize={'sm'}>
                                                {p.productName}
                                            </Text>
                                        </Flex>
                                        {/* {
                                            data?.length - 1 !== i &&
                                            <Divider height={'1px'} bgColor={'gray.400'} orientation={'horizontal'} />
                                        } */}
                                    </Flex>
                                ))
                        }
                    </Box>
                }
            </InputGroup>
        </Flex>
    )
}


export const matchDispatchToProps = dispatch => {
    return {
        search: (query) => dispatch(searchProducts(query))
    }
}

export default connect(null, matchDispatchToProps)(Navbar)
