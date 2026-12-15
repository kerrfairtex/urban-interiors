import {
    Box, Breadcrumb, BreadcrumbItem, Button, Flex, FormControl, FormLabel, Grid, HStack, Input,
    Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Skeleton,
    Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, Textarea, useDisclosure,
    VStack, Wrap, WrapItem
} from '@chakra-ui/react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { CaretLeft, CaretRight, ChatCircleText, Heart, MessengerLogo, Minus, Phone, Plus, ShoppingCart } from 'phosphor-react'
import { connect, useSelector } from 'react-redux'
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'

import { addToCart, decreaseQuantity, increaseQuantity } from '../../store/cartReducer'
import { addToWishlist } from '../../store/wishlistReducer'
import { getProduct } from '../../store/productReducer'
import ShareProduct from '../../components/product/ShareProduct'
import Meta from '../../components/meta/Meta'
import { api } from '../../utils/api'
import { authHref } from '../../utils/authReturn'
import { contactLinks, useContent } from '../../utils/content'
import { titleFor, useCategories } from '../../utils/categories'
import { encodeMessengerRef } from '../../utils/messengerRef'
import {
    chosen, describeSelection, getDimensions, getGroups, normalizeSelection, peso, priceLabel, startingPrice, unitPrice, VIEW_SLOTS
} from '../../utils/productOptions'

const Product3D = dynamic(() => import('../../components/product/Product3D'), {
    ssr: false,
    loading: () => <Skeleton w={'full'} h={{ base: '320px', md: '440px' }} rounded={'sm'} />
})

// "Message us" button. With NEXT_PUBLIC_MESSENGER_PAGE set (the Facebook Page username,
// once the Page bot is set up), m.me opens the Page chat and the bot posts the product
// card itself. Without it, the chat opens with the Facebook page set in admin Settings
// (the same one Contact and the footer use) and the button copies the message to paste.
const MESSENGER_BOT_PAGE = process.env.NEXT_PUBLIC_MESSENGER_PAGE || ''
// m.me ignores prefilled text on most phones, so the button also copies the message
// (with the product link, which Messenger previews with the photo) for the customer to paste.
const messengerText = (product, selection, price) => {
    const url = typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''
    return `Hi! I'm interested in the ${product.productName} (${describeSelection(selection)}) - ${peso(price)}. Is it available?\n${url}`
}
const messengerLink = (base, text) => `${base}?text=${encodeURIComponent(text)}`
const copyText = (text) => {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'))
}

const LoadingSkeleton = () => (
    <Flex marginY={8} gap={10} width={'full'} flexDirection={{ base: 'column', lg: 'row' }}>
        <Stack w={{ base: 'full', lg: '55%' }} spacing={3}>
            <Skeleton w={'full'} sx={{ aspectRatio: '4 / 3' }} rounded={'sm'} />
            <HStack>{[0, 1, 2, 3, 4].map(i => <Skeleton key={i} boxSize={'72px'} rounded={'md'} />)}</HStack>
        </Stack>
        <Stack w={{ base: 'full', lg: '45%' }} spacing={3}>
            <Skeleton w={'60%'} h={'32px'} />
            <Skeleton w={'30%'} h={'24px'} />
            <Skeleton w={'full'} h={'90px'} />
            <Skeleton w={'full'} h={'160px'} />
            <Skeleton w={'full'} h={'44px'} />
        </Stack>
    </Flex>
)

// Labelled photos: the five standard views first, then any other product photos.
const buildPhotos = (product) => {
    const views = product.details?.views || {}
    const photos = []
    const used = new Set()
    for (const { key, label } of VIEW_SLOTS) {
        if (views[key]) {
            photos.push({ label, src: views[key] })
            used.add(views[key])
        }
    }
    const extras = (product.images || []).filter(src => !used.has(src))
    extras.forEach((src, i) => photos.unshift({ label: extras.length > 1 ? `Photo ${extras.length - i}` : 'Main photo', src }))
    return photos
}

// Main photo, square-cut, with a caption strip under it (which view, where you are,
// previous/next) and the thumbnails below. On phones it runs to the screen edges.
const stepButtonProps = {
    minWidth: 10, height: 10, padding: 0, rounded: 'md', color: 'text.primary', background: 'transparent',
    borderWidth: '1.5px', borderColor: 'border.strong',
    _hover: { background: 'bg.surface', borderColor: 'text.primary' },
    _active: { transform: 'translateY(1px)' }
}

const PhotoGallery = ({ product, photos }) => {
    const [index, setIndex] = useState(0)
    const touchStartX = useRef(null)
    const total = photos.length
    const at = Math.min(index, total - 1)
    const current = photos[at]
    if (!current) return null
    const show = (i) => setIndex((i + total) % total)
    return (
        <Box w={'full'}>
            <Box marginX={{ base: -5, md: 0 }}>
                <Box
                    position={'relative'}
                    w={'full'}
                    overflow={'hidden'}
                    rounded={{ base: 'none', md: 'sm' }}
                    roundedBottom={'none'}
                    bgColor={'bg.subtle'}
                    sx={{ aspectRatio: '4 / 3' }}
                    style={{ touchAction: 'pan-y' }}
                    onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
                    onTouchEnd={(e) => {
                        if (touchStartX.current === null || total < 2) return
                        const distance = e.changedTouches[0].clientX - touchStartX.current
                        touchStartX.current = null
                        if (distance > 40) show(at - 1)
                        if (distance < -40) show(at + 1)
                    }}>
                    <Image
                        src={current.src}
                        alt={`${product.productName}: ${current.label}`}
                        fill
                        sizes={'(max-width: 992px) 100vw, 58vw'}
                        style={{ objectFit: 'contain' }}
                        priority
                    />
                </Box>
                <Flex alignItems={'center'} gap={3} paddingX={{ base: 5, md: 4 }} paddingY={2.5} bg={'bg.pine'}
                    roundedBottom={{ base: 'none', md: 'sm' }} borderTopWidth={'1px'} borderColor={'border.strong'}>
                    <Text flex={1} fontSize={'sm'} fontWeight={'bold'} color={'text.primary'} noOfLines={1}>{current.label}</Text>
                    {total > 1 && <>
                        <Text fontSize={'sm'} color={'text.secondary'} whiteSpace={'nowrap'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
                            {at + 1} of {total}
                        </Text>
                        <Button type={'button'} aria-label={'Previous photo'} onClick={() => show(at - 1)} {...stepButtonProps}>
                            <CaretLeft size={20} weight={'bold'} aria-hidden />
                        </Button>
                        <Button type={'button'} aria-label={'Next photo'} onClick={() => show(at + 1)} {...stepButtonProps}>
                            <CaretRight size={20} weight={'bold'} aria-hidden />
                        </Button>
                    </>}
                </Flex>
            </Box>
            {total > 1 &&
                <Wrap mt={3} spacing={2}>
                    {photos.map((p, i) => (
                        <WrapItem key={p.src + i}>
                            <VStack spacing={1} as={'button'} type={'button'} onClick={() => setIndex(i)} aria-label={`Show ${p.label}`}
                                aria-current={i === at ? 'true' : undefined} rounded={'sm'}>
                                <Box
                                    position={'relative'}
                                    boxSize={{ base: '60px', md: '72px' }}
                                    rounded={'sm'}
                                    overflow={'hidden'}
                                    bg={'bg.subtle'}
                                    borderWidth={2}
                                    borderColor={i === at ? 'accent.solid' : 'border.default'}>
                                    <Image src={p.src} alt={''} fill sizes={'72px'} style={{ objectFit: 'cover' }} />
                                </Box>
                                <Text fontSize={'2xs'} color={i === at ? 'accent.text' : 'text.secondary'} fontWeight={i === at ? 'bold' : 'normal'}>
                                    {p.label}
                                </Text>
                            </VStack>
                        </WrapItem>
                    ))}
                </Wrap>}
        </Box>
    )
}

const OptionGroup = ({ group, value, onChange }) => (
    <Box w={'full'}>
        <Text fontWeight={'bold'} fontSize={'sm'} color={'text.primary'} mb={2}>
            {group.label}: <Text as={'span'} fontWeight={'normal'} color={'text.body'}>{value}</Text>
        </Text>
        <Wrap spacing={2}>
            {group.choices.map(choice => {
                const active = choice.name === value
                return (
                    <WrapItem key={choice.name}>
                        <Button
                            size={'sm'}
                            height={'auto'}
                            minH={'36px'}
                            py={2}
                            variant={'ghost'}
                            rounded={'md'}
                            borderWidth={active ? 2 : 1}
                            borderColor={active ? 'accent.solid' : 'border.strong'}
                            bgColor={active ? 'accent.subtle' : 'bg.surface'}
                            color={'text.primary'}
                            fontWeight={active ? 'bold' : 'normal'}
                            _hover={{ borderColor: active ? 'accent.solid' : 'text.muted', color: 'text.primary' }}
                            whiteSpace={'normal'}
                            title={choice.note || undefined}
                            aria-pressed={active}
                            onClick={() => onChange(group.key, choice.name)}
                            leftIcon={choice.swatch ? (
                                <Box boxSize={'18px'} rounded={'full'} bgColor={choice.swatch} borderWidth={1} borderColor={'blackAlpha.400'} _dark={{ borderColor: 'whiteAlpha.500' }} />
                            ) : undefined}>
                            {/* First letter only: names like "Double 140 x 190 cm" keep their own spelling ("cm", "x"). */}
                            <Text as={'span'} display={'inline-block'} sx={{ '&::first-letter': { textTransform: 'uppercase' } }}>{choice.name}</Text>
                            {Number(choice.price) !== 0 &&
                                <Text as={'span'} ml={1} fontSize={'xs'} textColor={'text.secondary'}>
                                    {choice.price > 0 ? `+${peso(choice.price)}` : `−${peso(-choice.price)}`}
                                </Text>}
                        </Button>
                    </WrapItem>
                )
            })}
        </Wrap>
        {chosenNote(group, value) &&
            <Text fontSize={'xs'} textColor={'text.secondary'} mt={1}>{chosenNote(group, value)}</Text>}
    </Box>
)

// Options with only one choice (e.g. "As shown" on photo-album pieces) are listed as plain
// text: a button that can't be changed only makes the page longer.
const FixedOptions = ({ groups }) => groups.length > 0 && (
    <VStack as={'dl'} w={'full'} alignItems={'start'} spacing={1.5}>
        {groups.map(group => {
            const choice = group.choices[0]
            return (
                <Box key={group.key} fontSize={'sm'}>
                    <HStack spacing={2} alignItems={'center'}>
                        <Text as={'dt'} fontWeight={'bold'} color={'text.primary'}>{group.label}:</Text>
                        <HStack as={'dd'} spacing={1.5} color={'text.body'}>
                            {choice.swatch &&
                                <Box boxSize={'14px'} rounded={'full'} bgColor={choice.swatch} borderWidth={1} borderColor={'blackAlpha.400'} _dark={{ borderColor: 'whiteAlpha.500' }} />}
                            <Text as={'span'}>{choice.name}</Text>
                            {Number(choice.price) !== 0 &&
                                <Text as={'span'} fontSize={'xs'} color={'text.secondary'}>
                                    {choice.price > 0 ? `+${peso(choice.price)}` : `−${peso(-choice.price)}`}
                                </Text>}
                        </HStack>
                    </HStack>
                    {choice.note && <Text fontSize={'xs'} color={'text.secondary'} mt={0.5}>{choice.note}</Text>}
                </Box>
            )
        })}
    </VStack>
)

const chosenNote = (group, value) => group.choices.find(c => c.name === value)?.note

const SpecRow = ({ label, children }) => (
    <Grid as={'div'} gridTemplateColumns={'minmax(0, 2fr) minmax(0, 3fr)'} gap={3} paddingY={2.5}
        borderTopWidth={'1px'} borderColor={'border.strong'} _first={{ borderTopWidth: 0 }}>
        <Text as={'dt'} fontSize={'sm'} color={'text.secondary'}>{label}</Text>
        <Box as={'dd'} fontSize={'sm'} color={'text.primary'}>{children}</Box>
    </Grid>
)

const InquiryModal = ({ isOpen, onClose, product, selection, price, profile }) => {
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
    const [sending, setSending] = useState(false)
    const prefilled = useRef(false)

    // Fill in blanks once each time the form opens; later prop changes leave typed text alone.
    useEffect(() => {
        if (!isOpen) {
            prefilled.current = false
            return
        }
        if (prefilled.current) return
        prefilled.current = true
        setForm(f => ({
            ...f,
            name: f.name || profile?.displayName || '',
            email: f.email || profile?.email || '',
            message: f.message || `Hi, I'm interested in the ${product.productName} (${describeSelection(selection)}). Is it available, and how long is delivery to my area?`
        }))
    }, [isOpen, profile?.displayName, profile?.email, product.productName, selection])

    const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const send = async () => {
        if (form.name.trim().length < 2) return toast.error('Please enter your name')
        if (!form.phone.trim() && !form.email.trim()) return toast.error('Please enter a phone number or email so we can reply')
        setSending(true)
        try {
            await api('/api/inquiries', { method: 'POST', body: { productId: product.pid, selection, ...form } })
            toast.success('Inquiry sent! We will get back to you soon.')
            setForm(f => ({ ...f, message: '' }))
            onClose()
        } catch (e) {
            toast.error(e.message)
        } finally {
            setSending(false)
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size={'lg'}>
            <ModalOverlay />
            <ModalContent mx={4}>
                <ModalHeader fontFamily={'heading'} fontSize={'2xl'}>Send an inquiry</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <Box bgColor={'bg.pine'} rounded={'sm'} p={3} mb={4}>
                        <Text fontWeight={'bold'} fontSize={'sm'}>{product.productName}</Text>
                        <Text fontSize={'xs'} textColor={'text.body'}>{describeSelection(selection)}</Text>
                        <Text fontSize={'sm'} mt={1}>Quoted price: <b>{peso(price)}</b></Text>
                    </Box>
                    <Stack spacing={3}>
                        <FormControl isRequired>
                            <FormLabel fontSize={'sm'}>Your name</FormLabel>
                            <Input name={'name'} value={form.name} onChange={set} focusBorderColor={'accent.solid'} />
                        </FormControl>
                        <HStack align={'start'}>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Phone</FormLabel>
                                <Input name={'phone'} type={'tel'} value={form.phone} onChange={set} placeholder={'09XX XXX XXXX'} focusBorderColor={'accent.solid'} />
                            </FormControl>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Email</FormLabel>
                                <Input name={'email'} type={'email'} value={form.email} onChange={set} focusBorderColor={'accent.solid'} />
                            </FormControl>
                        </HStack>
                        <FormControl>
                            <FormLabel fontSize={'sm'}>Message</FormLabel>
                            <Textarea name={'message'} rows={4} value={form.message} onChange={set} focusBorderColor={'accent.solid'} />
                        </FormControl>
                    </Stack>
                </ModalBody>
                <ModalFooter gap={2}>
                    <Button variant={'quiet'} onClick={onClose}>Cancel</Button>
                    <Button variant={'solid'} isLoading={sending} onClick={send}>Send inquiry</Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

const ProductDetail =
    ({ getProduct, addToCart, increaseItemQuantity, decreaseItemQuantity, addToWishlist, initialProduct }) => {
        const router = useRouter()
        const categories = useCategories()
        const categoryTitle = (slug) => titleFor(categories, slug)
        // The product id is in the URL; fall back to the last clicked product for older links.
        const pid = router.query.product ||
            (typeof window !== 'undefined' ? localStorage.getItem('PRODUCT_REF') : null)

        const { isLoading, error, data } = useSelector((state) => state.product)
        const profile = useSelector((state) => state.session.profile)
        const hasNotAuth = profile.isEmpty
        const cart = profile.cart
        const wishlist = profile.wishlist
        const cartProduct = cart?.items?.[pid]

        const biz = contactLinks(useContent())
        const inquiry = useDisclosure()
        const [selection, setSelection] = useState({})
        const [adding, setAdding] = useState(false)
        // Whether the cart button in the page is on screen; if not, phones get a fixed copy.
        // Starts true, so the server's HTML and the first render have no fixed copy.
        const cartButtonRef = useRef(null)
        const [cartButtonInView, setCartButtonInView] = useState(true)
        useEffect(() => {
            const el = cartButtonRef.current
            if (!el || typeof IntersectionObserver === 'undefined') return
            const io = new IntersectionObserver(([entry]) => setCartButtonInView(entry.isIntersecting || entry.boundingClientRect.top < 0))
            io.observe(el)
            return () => io.disconnect()
        }, [product?.pid])

        useEffect(() => {
            if (pid) getProduct(pid)
        }, [pid, getProduct])

        // The server sends the product with the page (for search engines and a fast first view);
        // the store's copy takes over once loaded.
        const product = (!isLoading && data && data.pid === pid ? data : null) ||
            (initialProduct && initialProduct.pid === pid ? initialProduct : null)

        // Start from what's already in the cart, otherwise the first choice of each option.
        // Only when a different product is shown, so cart updates don't reset the shopper's choice.
        const selectionFor = useRef(null)
        useEffect(() => {
            if (!product || selectionFor.current === product.pid) return
            selectionFor.current = product.pid
            setSelection(normalizeSelection(product, cartProduct?.options))
        }, [product, cartProduct?.options])

        const groups = useMemo(() => (product ? getGroups(product) : []), [product])
        const sel = product ? normalizeSelection(product, selection) : {}
        const price = product ? unitPrice(product, sel) : 0
        const dims = product ? getDimensions(product, sel) : null
        const photos = useMemo(() => (product ? buildPhotos(product) : []), [product])
        const details = product?.details || {}
        const sameAsCart = cartProduct && describeSelection(normalizeSelection(product, cartProduct.options)) === describeSelection(sel)

        const variant = product && chosen(product, sel, 'variant')
        const size = product && chosen(product, sel, 'size')
        const stain = product && chosen(product, sel, 'stain')
        const finish = product && chosen(product, sel, 'finish')
        const woodType = product && chosen(product, sel, 'woodType')
        const color = product && chosen(product, sel, 'color')
        const model3d = details.model ? {
            model: details.model,
            width: dims.width || 150,
            depth: dims.depth || 90,
            height: dims.height || 76,
            seats: variant?.seats ?? size?.seats ?? 4,
            benches: variant?.bench ?? 0,
            stain: stain?.swatch || '#9a6a3c',
            finish: finish?.name || '',
            accent: details.model === 'live-edge'
                ? (color && color.swatch !== '#8B4513' ? color.swatch : '#1d1d1d')
                : (color?.swatch || '#8B4513'),
            paintedChairs: !!color && color.swatch !== '#8B4513' && details.model !== 'live-edge',
            upholsteredBack: details.model === 'dining-round-upholstered'
        } : null

        const onPick = (key, name) => setSelection(s => ({ ...s, [key]: name }))

        const handleAdd = async () => {
            if (hasNotAuth) {
                router.push(authHref('signup', { next: router.asPath, reason: 'cart' }))
                return
            }
            setAdding(true)
            await addToCart(pid, sel, cart)
            setAdding(false)
        }

        const cartButton = cartProduct && sameAsCart ?
            <Button w={'full'} size={'lg'} leftIcon={<ShoppingCart size={20} weight={'bold'} />} onClick={() => router.push('/cart')}>
                Go to cart
            </Button>
            :
            <Button w={'full'} size={'lg'} isLoading={adding} onClick={handleAdd}>
                {/* Price at the end, so it's in view next to the button after scrolling the options */}
                <Flex as={'span'} w={'full'} justifyContent={'space-between'} alignItems={'center'} gap={3}>
                    <Flex as={'span'} alignItems={'center'} gap={2}>
                        <ShoppingCart size={20} weight={'bold'} aria-hidden />
                        {cartProduct ? 'Update cart' : 'Add to cart'}
                    </Flex>
                    <Text as={'span'} sx={{ fontVariantNumeric: 'tabular-nums' }}>{peso(price)}</Text>
                </Flex>
            </Button>

        const missingViews = VIEW_SLOTS.filter(v => v.key !== 'detail' && !details.views?.[v.key]).length > 0

        return (
            <Flex
                as={'section'}
                paddingX={{ base: 5, md: 8, lg: 12 }}
                paddingY={{ base: 4, lg: 6 }}
                flexDirection={'column'}
                alignItems={'start'}>

                <Meta title={product ? `${product.productName} | Ka Elton Furniture` : 'Please wait... | Ka Elton Furniture'}
                    {...(product?.desc ? { description: product.desc.slice(0, 160) } : {})} />
                <ToastContainer />

                <Breadcrumb
                    spacing={2}
                    separator={<CaretRight color={'currentColor'} weight={'bold'} size={14} />}
                    fontSize={'sm'}
                    maxWidth={'full'}
                    color={'text.secondary'}>
                    <BreadcrumbItem textColor={'text.secondary'} _hover={{ color: 'accent.text' }}>
                        <Link href='/'>Home</Link>
                    </BreadcrumbItem>
                    <BreadcrumbItem textColor={'text.secondary'} _hover={{ color: 'accent.text' }}>
                        <Link href={`/${router.query.products || ''}`}>{categoryTitle(router.query.products || '')}</Link>
                    </BreadcrumbItem>
                    <BreadcrumbItem textColor={'text.primary'} isCurrentPage>
                        <Text noOfLines={1}>{product?.productName}</Text>
                    </BreadcrumbItem>
                </Breadcrumb>

                {!product && error && <Text mt={10}>Sorry, this product could not be found.</Text>}
                {!product && !error && <LoadingSkeleton />}

                {product &&
                    <Flex
                        marginTop={{ base: 3, lg: 6 }}
                        marginBottom={{ base: 10, lg: 16 }}
                        gap={{ base: 6, lg: 14 }}
                        alignItems={'start'}
                        width={'full'}
                        flexDirection={{ base: 'column', lg: 'row' }}>

                        {/* Media: labelled photos and the interactive 3D model */}
                        {/* Sits below the sticky site header while the details scroll past. */}
                        <Box w={{ base: 'full', lg: '58%' }} position={{ lg: 'sticky' }} top={{ lg: '136px' }}>
                            <Tabs variant={'line'} size={'sm'} isLazy>
                                {model3d &&
                                    <TabList mb={3} borderColor={'border.default'}>
                                        {[`Photos (${photos.length})`, '3D model, turn it around'].map(label => (
                                            <Tab key={label} fontWeight={'bold'} color={'text.secondary'} paddingX={3}
                                                _selected={{ color: 'accent.text', borderColor: 'accent.solid' }}>
                                                {label}
                                            </Tab>
                                        ))}
                                    </TabList>}
                                <TabPanels>
                                    <TabPanel p={0} borderTopWidth={0}>
                                        <PhotoGallery product={product} photos={photos} />
                                        {details.imageNote &&
                                            <Text fontSize={'xs'} textColor={'text.secondary'} mt={2}>
                                                {details.imageNote}
                                            </Text>}
                                        {model3d && missingViews &&
                                            <Text fontSize={'xs'} textColor={'text.secondary'} mt={2}>
                                                See this piece from the front, back, side and top in the <b>3D model</b> tab.
                                            </Text>}
                                    </TabPanel>
                                    {model3d &&
                                        <TabPanel p={0}>
                                            <Product3D {...model3d} />
                                        </TabPanel>}
                                </TabPanels>
                            </Tabs>
                        </Box>

                        {/* Info, options, price and actions */}
                        <VStack w={{ base: 'full', lg: '42%' }} alignItems={'start'} spacing={6}>
                            <Box>
                                <Text as={'h1'} fontSize={{ base: '3xl', lg: '4xl' }} color={'text.primary'} lineHeight={1.08} sx={{ textWrap: 'balance' }}>
                                    {product.productName}
                                </Text>
                                <Text fontWeight={'bold'} fontSize={{ base: '2xl', lg: '3xl' }} color={'text.primary'} mt={3} aria-live={'polite'}
                                    sx={{ fontVariantNumeric: 'tabular-nums' }}>
                                    {peso(price)}
                                </Text>
                                <Text fontSize={'sm'} color={'text.secondary'} mt={0.5}>
                                    {groups.length > 0 ? 'Made to order. The price changes with the options you choose.' : 'Made to order in our workshop in Ronda.'}
                                </Text>
                            </Box>

                            {product.desc &&
                                <Text color={'text.body'} lineHeight={1.7} maxWidth={'60ch'} whiteSpace={'pre-line'}>{product.desc}</Text>}

                            {groups.filter(g => g.choices.length > 1).map(group => (
                                <OptionGroup key={group.key} group={group} value={sel[group.key]} onChange={onPick} />
                            ))}
                            <FixedOptions groups={groups.filter(g => g.choices.length === 1)} />

                            <Box w={'full'} bg={'bg.pine'} rounded={'sm'} paddingX={{ base: 4, md: 5 }} paddingTop={4} paddingBottom={2}>
                                <Text as={'h2'} fontSize={'xl'} color={'text.primary'} mb={1}>Size and wood</Text>
                                <Box as={'dl'}>
                                        <SpecRow label={'Width'}>{dims.width} cm ({(dims.width / 2.54).toFixed(0)} in)</SpecRow>
                                        <SpecRow label={'Depth'}>{dims.depth} cm ({(dims.depth / 2.54).toFixed(0)} in)</SpecRow>
                                        <SpecRow label={'Height'}>{dims.height} cm ({(dims.height / 2.54).toFixed(0)} in)</SpecRow>
                                        <SpecRow label={'Weight'}>{dims.weight ? `approx. ${dims.weight} kg` : 'Ask us'}</SpecRow>
                                        <SpecRow label={'Wood species'}>{woodType?.name || details.wood?.species || 'Ask us'}</SpecRow>
                                        {finish && <SpecRow label={'Finish'}>{finish.name}{finish.note ? ` — ${finish.note}` : ''}</SpecRow>}
                                        {details.wood?.construction?.length > 0 &&
                                            <SpecRow label={'Construction'}>
                                                <Box as={'ul'} pl={4}>
                                                    {details.wood.construction.map(c => <li key={c}>{c}</li>)}
                                                </Box>
                                            </SpecRow>}
                                </Box>
                            </Box>

                            <VStack w={'full'} spacing={3}>
                                {cartProduct &&
                                    <HStack w={'full'} justifyContent={'space-between'} bgColor={'bg.muted'} rounded={'md'} px={3} py={2}>
                                        <Text fontSize={'sm'} fontWeight={'bold'}>In your cart</Text>
                                        <HStack spacing={4}>
                                            <Button size={'sm'} variant={'quiet'} bg={'bg.surface'} aria-label={'Decrease quantity'}
                                                onClick={() => cartProduct.quantity > 1 && decreaseItemQuantity(pid, cart)}>
                                                <Minus size={14} weight={'bold'} />
                                            </Button>
                                            <Text fontWeight={'bold'} sx={{ fontVariantNumeric: 'tabular-nums' }}>{cartProduct.quantity}</Text>
                                            <Button size={'sm'} variant={'quiet'} bg={'bg.surface'} aria-label={'Increase quantity'}
                                                onClick={() => increaseItemQuantity(pid, cart)}>
                                                <Plus size={14} weight={'bold'} />
                                            </Button>
                                        </HStack>
                                    </HStack>}

                                <Box ref={cartButtonRef} w={'full'}>{cartButton}</Box>

                                {/* Phones: the same button, fixed just above the tab bar while the one
                                    above is out of view (e.g. while scrolling the options). */}
                                {!cartButtonInView &&
                                    <Box display={{ base: 'block', lg: 'none' }} position={'fixed'} zIndex={'sticky'}
                                        left={4} right={4} bottom={'calc(var(--tabbar-height) + env(safe-area-inset-bottom) + 10px)'}
                                        rounded={'md'} boxShadow={'0 8px 24px rgba(43, 29, 20, 0.22)'}>
                                        {cartButton}
                                    </Box>}

                                <Button
                                    as={'a'}
                                    href={MESSENGER_BOT_PAGE
                                        ? `https://m.me/${MESSENGER_BOT_PAGE}?ref=${encodeMessengerRef(pid, sel)}`
                                        : messengerLink(biz.messengerLink, messengerText(product, sel, price))}
                                    onClick={() => {
                                        if (MESSENGER_BOT_PAGE) return
                                        // Runs in the tap itself, so the browser allows the copy; the link then opens Messenger.
                                        copyText(messengerText(product, sel, price))
                                            .then(() => toast.info('Message copied - paste it in the Messenger chat and send', { autoClose: 6000 }))
                                            .catch(() => {})
                                    }}
                                    target={'_blank'}
                                    rel={'noopener noreferrer'}
                                    w={'full'}
                                    size={'lg'}
                                    fontSize={'md'}
                                    variant={'secondary'}
                                    leftIcon={<Box as={'span'} color={'#0866FF'} _dark={{ color: '#4A9BFF' }} display={'inline-flex'}><MessengerLogo size={22} weight={'fill'} /></Box>}>
                                    Ask about it on Messenger
                                </Button>

                                <Grid w={'full'} gridTemplateColumns={'repeat(2, minmax(0, 1fr))'} gap={2} paddingTop={1}>
                                    <Button
                                        variant={'quiet'}
                                        height={12}
                                        paddingX={3}
                                        aria-pressed={!!wishlist?.includes(pid)}
                                        leftIcon={wishlist?.includes(pid)
                                            ? <Box as={'span'} color={'danger.text'} display={'inline-flex'}><Heart size={18} weight={'fill'} /></Box>
                                            : <Heart size={18} weight={'bold'} />}
                                        onClick={() => (hasNotAuth ? router.push(authHref('signup', { next: router.asPath, reason: 'wishlist' })) : addToWishlist(pid, wishlist))}>
                                        {wishlist?.includes(pid) ? 'Saved' : 'Save'}
                                    </Button>
                                    <ShareProduct title={product.productName} image={product.images?.[0]} price={peso(price)} />
                                    <Button variant={'quiet'} height={12} paddingX={3} leftIcon={<ChatCircleText size={18} weight={'bold'} />} onClick={inquiry.onOpen}>
                                        Send inquiry
                                    </Button>
                                    <Button as={'a'} href={biz.tel} variant={'quiet'} height={12} paddingX={3} leftIcon={<Phone size={18} weight={'bold'} />}>
                                        Call us
                                    </Button>
                                </Grid>

                                <Text fontSize={'sm'} color={'text.secondary'} textAlign={'center'} paddingTop={2}>
                                    Need 10 or more for a business?{' '}
                                    <Link href={`/bulk-orders?product=${pid}`}>
                                        <Text as={'span'} color={'accent.text'} textDecoration={'underline'}>Request a bulk quote</Text>
                                    </Link>
                                </Text>
                            </VStack>
                        </VStack>

                        <InquiryModal
                            isOpen={inquiry.isOpen}
                            onClose={inquiry.onClose}
                            product={product}
                            selection={sel}
                            price={price}
                            profile={profile}
                        />
                    </Flex>
                }
            </Flex>
        )
    }

export const matchDispatchToProps = dispatch => ({
    getProduct: (productId) => dispatch(getProduct(productId)),
    addToCart: (productId, selection, prevCart) => dispatch(addToCart(productId, selection, prevCart)),
    increaseItemQuantity: (productId) => dispatch(increaseQuantity(productId)),
    decreaseItemQuantity: (productId) => dispatch(decreaseQuantity(productId)),
    addToWishlist: (productId, prevWishlist) => dispatch(addToWishlist(productId, prevWishlist))
})

// Google product data (schema.org JSON-LD): name, photos, price in pesos, availability,
// brand and size, so search results can show the product with its price.
const productJsonLd = (product, { site, url, categoryTitle }) => {
    const abs = (src) => (/^https?:\/\//.test(src) ? src : `${site}${src.startsWith('/') ? '' : '/'}${src}`)
    const photos = [...new Set([...(product.images || []), ...Object.values(product.details?.views || {})])].filter(Boolean)
    const low = startingPrice(product)
    const high = getGroups(product).reduce((sum, g) => sum + Math.max(...g.choices.map(c => Number(c.price) || 0)), Number(product.productPrice) || 0)
    const seller = { '@type': 'Organization', name: 'Ka Elton Furniture' }
    const offer = { priceCurrency: 'PHP', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url, seller }
    const dims = getDimensions(product)
    const cm = (v) => (v > 0 ? { '@type': 'QuantitativeValue', value: v, unitCode: 'CMT' } : undefined)
    const product_ = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.productName,
        description: (product.desc || '').slice(0, 5000) || undefined,
        image: photos.slice(0, 10).map(abs),
        sku: product.pid,
        brand: { '@type': 'Brand', name: 'Ka Elton Furniture' },
        category: categoryTitle || undefined,
        color: (product.color || []).join(', ') || undefined,
        material: product.details?.wood?.species || undefined,
        width: cm(dims.width), depth: cm(dims.depth), height: cm(dims.height),
        weight: dims.weight ? { '@type': 'QuantitativeValue', value: dims.weight, unitCode: 'KGM' } : undefined,
        offers: high > low
            ? { '@type': 'AggregateOffer', lowPrice: low, highPrice: Math.round(high), offerCount: 1, ...offer }
            : { '@type': 'Offer', price: low, ...offer }
    }
    const crumbs = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { name: 'Home', item: `${site}/` },
            { name: 'Shop', item: `${site}/products` },
            categoryTitle && { name: categoryTitle, item: `${site}/${product.category}` },
            { name: product.productName, item: url }
        ].filter(Boolean).map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c }))
    }
    // JSON drops the undefined fields; "<" is escaped so text can't close the script tag.
    return JSON.stringify([product_, crumbs]).replace(/</g, '\\u003c')
}

// Each product page is built on its first visit (not during deploys: the build runs far from
// the database, so ~500 pages added minutes to every deploy), then kept and refreshed at most
// every minute (and right after the product is edited in admin), so later visitors never wait
// for a build. The page shows this copy at once and also re-reads the product in the browser.
// The product is loaded here for the link-preview tags (Messenger/Facebook), which _app
// writes into the HTML.
export const getStaticPaths = async () => ({ paths: [], fallback: 'blocking' })

// If a refresh fails (e.g. the database is unreachable), the error is thrown on purpose:
// Next.js then keeps serving the last good page instead of a broken one.
export const getStaticProps = async ({ params }) => {
    const { db, isUuid, toProduct } = await import('../../lib/db')
    if (!isUuid(params.product)) return { notFound: true }
    const sql = await db()
    const rows = await sql`SELECT * FROM products WHERE id = ${params.product} AND NOT hidden`
    if (!rows.length) return { notFound: true, revalidate: 60 }
    const product = toProduct(rows[0])
    // Same product under the wrong category (old link, or category changed): send to the right address.
    if (product.category && product.category !== params.products)
        return { redirect: { destination: `/${encodeURIComponent(product.category)}/${params.product}`, permanent: true }, revalidate: 60 }
    const { builtSiteUrl } = await import('../../lib/site')
    const site = builtSiteUrl()
    const image = (product.images || [])[0] || ''
    const url = `${site}/${params.products}/${params.product}`
    const { getContent } = await import('../../lib/settings')
    const [content, categoryRows] = await Promise.all([
        getContent(sql),
        sql`SELECT title FROM categories WHERE slug = ${product.category}`
    ])
    return {
        props: {
            content,
            initialProduct: JSON.parse(JSON.stringify(product)),
            jsonLd: productJsonLd(product, { site, url, categoryTitle: categoryRows[0]?.title }),
            og: {
                title: `${product.productName} - ${priceLabel(product)}`,
                description: (product.desc || '').slice(0, 200),
                image: !image ? '' : /^https?:\/\//.test(image) ? image : `${site}${image}`,
                url
            }
        },
        revalidate: 60
    }
}

export default connect(null, matchDispatchToProps)(ProductDetail)
