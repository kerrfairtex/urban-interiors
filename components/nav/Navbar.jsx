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

    return (
        <Flex
            as={'nav'}
            paddingX={{ base: 6, lg: 12 }}
            paddingY={4}
            boxShadow={'sm'}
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
                        fontWeight={'semibold'}
                        fontSize={{ base: 'lg', md: 'xl' }}
                        letterSpacing={'wide'}
                        textColor={'text.primary'}
                        transition={'all .4s'}
                        _groupHover={{ color: 'gold.500' }}>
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
                        fontSize={'sm'}
                        _placeholder={{ fontSize: 'sm' }}
                        focusBorderColor={'gold.500'}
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
                                                router.push(`${p.category}/${p.pid}`)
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
                                <Button variant={'ghost'}
                                    fontWeight={'medium'}
                                    shadow={'sm'}
                                    borderWidth={1}
                                    borderColor={'border.strong'}
                                    transition={'all .5s'}
                                    _hover={{
                                        boxShadow: 'lg',
                                        backgroundColor: 'gold.500',
                                        borderColor: 'gold.500',
                                        color: 'white',
                                        transform: 'scale(1.05)'
                                    }}
                                    onClick={() => router.push('/signup')}>
                                    Signup
                                </Button>
                                <Button
                                    variant={'ghost'}
                                    padding={0}
                                    transition={'all .5s'}
                                    fontWeight={'medium'}
                                    onClick={() => router.push('/login')}>
                                    login
                                </Button>
                            </HStack>
                            :
                            <>
                                {auth.isAdmin &&
                                    <IconButton
                                        aria-label={'admin'}
                                        bg={'accent.subtle'}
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
                                            color: 'gold.500'
                                        }}
                                        onClick={() => router.push('/admin')} />
                                }

                                <IconButton
                                    aria-label={'account'}
                                    bg={'accent.subtle'}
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
                                        color: 'gold.500'
                                    }}
                                    onClick={onOpen} />
                            </>
                    }

                    <ThemeToggle />

                    <Box
                        position={'relative'}>
                        <IconButton
                            aria-label={'shopping cart'}
                            bg={'accent.subtle'}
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
                                color: 'gold.500'
                            }}
                            onClick={() => router.push('/cart')} />

                        {
                            cart && cart.totalItems > 0 &&
                            <Circle
                                size='16px'
                                bg='gold.500'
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
                </HStack>

                <Drawer
                    isOpen={isOpen}
                    placement={'right'}
                    onClose={onClose}
                    finalFocusRef={menuRef}>
                    <DrawerOverlay />
                    <DrawerContent>
                        <DrawerCloseButton />
                        <DrawerHeader fontFamily={'heading'} fontWeight={'semibold'}>Ka Elton Furniture</DrawerHeader>

                        <DrawerBody>
                            {
                                auth.isEmpty ?
                                    <VStack
                                        w={'full'}
                                        h={'full'}
                                        justifyContent={'center'}>
                                        <Text
                                            fontSize={'3xl'}
                                            fontWeight={'bold'}>
                                            Get started
                                        </Text>
                                        <Button
                                            variant={'solid'}
                                            w={'100%'}
                                            mt={8}
                                            fontWeight={'medium'}
                                            shadow={'lg'}
                                            transition={'all .5s'}
                                            textTransform={'uppercase'}
                                            _hover={{
                                                boxShadow: 'lg',
                                                backgroundColor: 'gold.500',
                                                borderColor: 'gold.500',
                                                color: 'white',
                                                transform: 'scale(1.05)'
                                            }}
                                            onClick={() => router.push('/signup')}>
                                            Signup
                                        </Button>
                                        <Button
                                            variant={'ghost'}
                                            borderWidth={1}
                                            borderColor={'border.strong'}
                                            w={'100%'}
                                            transition={'all .5s'}
                                            fontWeight={'medium'}
                                            onClick={() => router.push('/login')}>
                                            login
                                        </Button>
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
                                                        variant={'solid'}
                                                        w={'100%'}
                                                        mt={8}
                                                        fontWeight={'medium'}
                                                        shadow={'lg'}
                                                        py={5}
                                                        display={{ base: 'inline-flex', lg: 'none' }}
                                                        transition={'all .5s'}
                                                        textTransform={'uppercase'}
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
                                                        fontWeight={'medium'}
                                                        shadow={'sm'}
                                                        textColor={'danger.text'}
                                                        borderWidth={'1px'}
                                                        borderColor={'border.default'}
                                                        transition={'all .5s'}
                                                        textTransform={'uppercase'}
                                                        leftIcon={<SignOut size={24} />}
                                                        onClick={() => {
                                                            dispatch(signOut())
                                                            router.replace('/')
                                                        }}>
                                                        logout
                                                    </Button>
                                                </AccordionPanel>
                                            </AccordionItem>
                                        </Accordion>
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
                        aria-label={'mobile menu'}
                        color={'text.primary'}
                        variant={'ghost'}
                        justifyContent={'end'}
                        icon={
                            <Tooltip
                                hasArrow
                                label={'Cart'}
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
                            bg='gold.500'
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

            {/* Main pages: a row under the logo; scrolls sideways on small screens. */}
            <HStack as={'ul'} listStyleType={'none'} spacing={{ base: 5, md: 7 }} mt={{ base: 3, lg: 4 }} overflowX={'auto'}
                fontSize={'sm'} fontWeight={'medium'} whiteSpace={'nowrap'} aria-label={'Main pages'}>
                {[['/products', 'Shop'], ['/gallery', 'Gallery'], ['/about', 'About'], ['/contact', 'Contact']].map(([href, label]) => (
                    <Box as={'li'} key={href}>
                        <Link as={NextLink} href={href} paddingY={1} display={'inline-block'}
                            color={router.pathname === href ? 'gold.600' : 'gray.700'}
                            borderBottomWidth={2} borderColor={router.pathname === href ? 'gold.500' : 'transparent'}
                            aria-current={router.pathname === href ? 'page' : undefined}
                            _hover={{ color: 'accent.text', textDecoration: 'none' }}>
                            {label}
                        </Link>
                    </Box>
                ))}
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
                    fontSize={'sm'}
                    _placeholder={{ fontSize: 'sm' }}
                    focusBorderColor={'gold.500'}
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
                                            router.push(`${p.category}/${p.pid}`)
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
