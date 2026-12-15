import {
    Accordion,
    AccordionButton,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    Box,
    Breadcrumb,
    BreadcrumbItem,
    Button,
    Circle,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerHeader,
    DrawerOverlay,
    Flex,
    Grid,
    HStack,
    IconButton,
    Radio,
    RadioGroup,
    RangeSlider,
    RangeSliderFilledTrack,
    RangeSliderThumb,
    RangeSliderTrack,
    Skeleton,
    Stack,
    Text,
    useDisclosure,
    VStack,
} from '@chakra-ui/react';
import { useRouter } from 'next/router'
import { CaretRight, FunnelSimple } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { connect, useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'

import noProduct from '../public/no_product.png'
import ProductItem from '../components/product/ProductItem'
import { countLabel, fetchProducts as setProductList, getProducts, getProductsByColor, getProductsByPrice, hasList, listFromPage } from '../store/productsReducer'
import Image from 'next/image'
import { titleFor, useCategories } from '../utils/categories'
import Meta from '../components/meta/Meta';
import { priceLabel, peso } from '../utils/productOptions'

const LoadingSkeleton = () => {
    return (
        <Grid
            gridTemplateColumns={{
                base: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
                lg: 'repeat(5, minmax(0, 1fr))'
            }}
            rowGap={{ base: 2, lg: 8 }}
            columnGap={{ base: 2, lg: 8 }}
            paddingX={{ base: 1, lg: 0 }}
            placeItems={'center'}
            w={'full'}
            marginY={8}>
            {
                [...Array(10).keys()].map(item => (
                    <VStack
                        key={item}
                        justifyContent={'start'}
                        alignItems={'start'}>
                        <Skeleton
                            width={{ base: '150px', md: '220px' }}
                            height={{ base: '180px', md: '220px' }}
                            rounded={'lg'}
                            fadeDuration={2}
                        />
                        <Skeleton
                            width={'140px'}
                            height={'10px'}
                            rounded={'lg'}
                            fadeDuration={2}
                        />
                        <Skeleton
                            width={'70px'}
                            height={'10px'}
                            rounded={'lg'}
                            fadeDuration={2}
                        />
                    </VStack>
                ))
            }
        </Grid>
    )
}

const FilterAccordionItem = ({ accordionTitle, cat, filterByColor, items, lastVisible }) => {

    return (
        <AccordionItem>
            <h2>
                <AccordionButton>
                    <Box flex='1' textAlign='left' textColor={'text.primary'} fontWeight={'medium'}>
                        {accordionTitle}
                    </Box>
                    <AccordionIcon />
                </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
                <VStack
                    justifyContent={'start'}
                    alignItems={'start'}>
                    {
                        <RadioGroup>
                            <Stack spacing={2} direction='column'>
                                {
                                    items.map((item, i) => (
                                        <Radio
                                            key={i}
                                            value={item}
                                            colorScheme={'brand'}
                                            onChange={e => filterByColor(cat, e.currentTarget.value.toLowerCase(), lastVisible)}>
                                            {item}
                                        </Radio>
                                    ))
                                }
                            </Stack>
                        </RadioGroup>
                    }
                </VStack>
            </AccordionPanel>
        </AccordionItem>
    )
}

const FilterDrawer = ({ isOpen, onClose, btnRef, cat, lastVisible, fetchProducts, filterByColor, filterByPrice }) => {

    const [priceRange, setPriceRange] = useState([0, 150000])

    return (
        <>
            <Drawer
                isOpen={isOpen}
                placement={'left'}
                onClose={onClose}
                finalFocusRef={btnRef}>

                <DrawerOverlay />
                <DrawerContent>
                    <DrawerCloseButton />
                    <DrawerHeader mt={6}>
                        <HStack spacing={3}
                            alignItems={'center'}>
                            <FunnelSimple size={24} />
                            <Text>Filter items by</Text>
                        </HStack>
                    </DrawerHeader>

                    <DrawerBody>
                        <Accordion defaultIndex={[0]} allowMultiple>

                            <FilterAccordionItem
                                accordionTitle={'Colors'}
                                cat={cat}
                                filterByColor={filterByColor}
                                items={['White', 'Matte black', 'Velvet', 'Brown']}
                                lastVisible={lastVisible}
                            />

                            <Text
                                textColor={'text.primary'}
                                fontWeight={'semibold'}
                                marginTop={4}>
                                Price (Peso)
                            </Text>

                            <RangeSlider aria-label={PRICE_THUMB_LABELS}
                                defaultValue={[0, 150000]}
                                marginTop={2}
                                onChange={(val) => setPriceRange(val)}
                                min={0}
                                max={150000}
                                step={500}>
                                <RangeSliderTrack>
                                    <RangeSliderFilledTrack bgColor={'accent.solid'} />
                                </RangeSliderTrack>

                                <RangeSliderThumb boxSize={5} index={0} bgColor={'bg.muted'} />
                                <RangeSliderThumb boxSize={5} index={1} bgColor={'bg.muted'} />
                            </RangeSlider>
                            <Flex
                                justifyContent={'space-between'}>
                                <Text
                                    textColor={'text.primary'}
                                    fontSize={'xs'}
                                    fontWeight={'medium'}>
                                    {peso(priceRange[0])}
                                </Text>

                                <Text
                                    textColor={'text.primary'}
                                    fontSize={'xs'}
                                    fontWeight={'medium'}>
                                    {peso(priceRange[1])}
                                </Text>
                            </Flex>

                            <Flex
                                mt={4}
                                alignItems={'center'}>
                                <Button
                                    variant={'solid'}
                                    paddingX={18}
                                    paddingY={2}
                                    mr={3}
                                    onClick={() => filterByPrice(cat, priceRange[0], priceRange[1], lastVisible)}>
                                    Apply
                                </Button>
                                <Button
                                    variant={'ghost'}
                                    borderWidth={1}
                                    paddingX={18}
                                    paddingY={2}
                                    _hover={{ bgColor: 'blackAlpha.100', color: 'accent.text' }}
                                    onClick={() => fetchProducts(cat)}>
                                    clear
                                </Button>
                            </Flex>
                        </Accordion>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    )
}

// Chakra's RangeSlider takes one label per thumb.
const PRICE_THUMB_LABELS = ['Minimum price', 'Maximum price']

const Products = ({ initialList, getProducts, getProductsByColor, getProductsByPrice }) => {
    const router = useRouter()
    const categories = useCategories()
    const categoryTitle = (slug) => titleFor(categories, slug)
    const path = String(router.query.products || '')

    const { isOpen, onOpen, onClose } = useDisclosure()
    const buttonDrawerRef = useRef()
    const containerRef = useRef(null)

    const dispatch = useDispatch()
    const stored = useSelector((state) => state.products)
    const storeReady = hasList(stored, path)
    // The first page of this category comes built into the page, so its photos start loading
    // with the HTML. Until the store holds this list, show that page; the store then takes it
    // over, and "Load more" and the filters carry on from there as before.
    // Once the store holds anything for this category (this list, a filter, "Load more", or an
    // error), it is what's shown.
    const builtIn = initialList && initialList.category === path ? listFromPage(initialList) : null
    const storeHasCategory = stored.category === path && (stored.isLoaded || stored.isFetching || !!stored.error)
    const products = storeHasCategory || !builtIn ? stored : builtIn
    const { isLoading, isFetching, isLoaded, error, data, lastVisible, endOfData, filter, total } = products
    const listReady = storeHasCategory ? storeReady : !!builtIn

    // Coming back to this category (e.g. with Back) keeps the list already loaded, so the page
    // is as long as before and the browser can return to the same spot.
    useEffect(() => {
        if (storeReady) return
        if (builtIn) dispatch(setProductList(builtIn))
        else getProducts(path, {}, null)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [path, getProducts])

    if (error) return <Text>An error occurred.</Text>

    const fetchProducts = (path, data, lastVisible, filter) => {
        getProducts(path, data, lastVisible, filter)
    }

    return (
        <Flex
            as={'section'}
            paddingX={{ base: 6, lg: 12 }}
            paddingY={8}
            flexDirection={'column'}
            justifyContent={'center'}
            alignItems={'center'}>

            <ToastContainer />
            <Meta title={`${categoryTitle(path)} | Ka Elton Furniture`}
                description={`${categoryTitle(path)} handcrafted in solid wood and made to order in Ronda, Cebu. Choose the size, finish and options you need.`} />

            <Flex
                alignItems={'center'}
                w={'full'}>
                <IconButton
                    aria-label={'Filter products'}
                    variant={'ghost'}
                    ref={buttonDrawerRef}
                    onClick={onOpen}
                    marginEnd={{ base: 3, md: 8 }}
                    icon={<FunnelSimple size={24} weight={'regular'} />}
                    _hover={{ background: 'bg.muted', color: 'accent.text' }} />

                <Breadcrumb
                    spacing={2}
                    separator={<CaretRight color={'currentColor'} weight={'bold'} size={14} />}
                    fontWeight={'medium'}
                    fontSize={'sm'}
                    textDecoration={'none'}>
                    <BreadcrumbItem textColor={'text.secondary'} transition={'all .2s'} _hover={{ color: 'accent.text' }}>
                        <Link href='/'>Home</Link>
                    </BreadcrumbItem>

                    <BreadcrumbItem textColor={'text.primary'} textTransform={'capitalize'} isCurrentPage>
                        <Text as={'h1'} fontSize={'inherit'} fontWeight={'inherit'}>{categoryTitle(path)}</Text>
                    </BreadcrumbItem>
                </Breadcrumb>

            </Flex>

            {listReady && Object.values(data).length > 0 &&
                <Text alignSelf={'start'} fontSize={'sm'} color={'text.secondary'} marginTop={3}>
                    {countLabel(Object.values(data).length, total)}
                </Text>}

            {
                isLoaded && Object.values(data).length === 0 &&
                <VStack
                    width={'full'}
                    height={'60vh'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    flexDirection={'column'}>

                    <Circle
                        bgColor={'bg.illustration'}
                        size={'140px'}>
                        <Image
                            src={noProduct}
                            alt={'No product found'}
                            width={85}
                        />
                    </Circle>

                    <Text
                        fontWeight={'bold'}
                        fontSize={'2xl'}
                        textColor={'text.primary'}>
                        No products found!
                    </Text>

                    <Text
                        fontWeight={'medium'}
                        fontSize={'md'}
                        textColor={'text.primary'}
                        noOfLines={2}
                        maxW={'md'}
                        textAlign={'center'}>
                        Sorry, no matching products were found for the query.
                    </Text>

                    <Button
                        variant={'solid'}
                        marginTop={10}
                        onClick={() => router.reload()}>
                        Refresh page
                    </Button>
                </VStack>
            }

            {
                isFetching ?
                    <LoadingSkeleton />
                    :
                    <Flex
                        w={'full'}
                        marginY={8}
                        flexDirection={'column'}
                        justifyContent={'center'}
                        alignItems={'center'}>
                        <Grid
                            w={'full'}
                            gridTemplateColumns={{
                                base: 'repeat(2, minmax(0, 1fr))',
                                md: 'repeat(3, minmax(0, 1fr))',
                                lg: 'repeat(5, minmax(0, 1fr))'
                            }}
                            rowGap={{ base: 4, lg: 8 }}
                            columnGap={{ base: 4, lg: 8 }}
                            ref={containerRef}
                            css={{
                                '&::-webkit-scrollbar': {
                                    display: 'none'
                                }
                            }}>
                            {
                                Object.values(data).map(product => (
                                    <ProductItem
                                        key={product.pid}
                                        productId={product.pid}
                                        productTitle={product.productName}
                                        productImg={product.images[0]}
                                        productPrice={priceLabel(product)}
                                    />))
                            }
                        </Grid>

                        { !endOfData ?
                            <Button variant={'ghost'}
                                fontWeight={'medium'}
                                shadow={'sm'}
                                borderWidth={1}
                                borderColor={'border.strong'}
                                transition={'all .5s'}
                                mt={6}
                                textTransform={'capitalize'}
                                onClick={() => fetchProducts(path, data, lastVisible, filter)}>
                                Load more
                            </Button>
                            :
                            Object.values(data).length > 0 &&
                            <Text mt={6} fontWeight={'light'} fontSize={'sm'}>
                                You&apos;ve reached the end of products listing
                            </Text>
                        }
                    </Flex>
            }

            <FilterDrawer
                isOpen={isOpen}
                onClose={onClose}
                btnRef={buttonDrawerRef}
                cat={path}
                lastVisible={lastVisible}
                fetchProducts={getProducts}
                filterByColor={getProductsByColor}
                filterByPrice={getProductsByPrice}
            />

        </Flex>
    )
}

export const matchDispatchToProps = dispatch => {
    return {
        getProducts: (path, data, lastVisible, filter) =>
            dispatch(getProducts(path, data, lastVisible, filter)),
        getProductsByColor: (cat, color, lastVisible) =>
            dispatch(getProductsByColor(cat, color, lastVisible)),
        getProductsByPrice: (cat, minPrice, maxPrice, lastVisible) =>
            dispatch(getProductsByPrice(cat, minPrice, maxPrice, lastVisible))
    }
}

// Built ahead of time for every visible category, and refreshed at most every minute (and
// right after admin edits to its products or the category), so no visitor waits for a build.
// The first page of products is built in, so their photos start loading with the page.
// Unknown or hidden addresses (typos, removed pages, old links) get a real "Page not found".
export const getStaticPaths = async () => {
    try {
        const { db } = await import('../lib/db')
        const sql = await db()
        const rows = await sql`SELECT slug FROM categories WHERE NOT hidden`
        return { paths: rows.map(r => ({ params: { products: r.slug } })), fallback: 'blocking' }
    } catch (e) {
        // No database during this build (e.g. on a local machine): each page is built on its first visit.
        console.error('Category list failed during build:', e.message)
        return { paths: [], fallback: 'blocking' }
    }
}

// If a refresh fails (e.g. the database is unreachable), the error is thrown on purpose:
// Next.js then keeps serving the last good page instead of a broken one.
export const getStaticProps = async ({ params }) => {
    const slug = String(params.products)
    const { db } = await import('../lib/db')
    const { listProducts } = await import('../lib/productList')
    const sql = await db()
    const rows = await sql`SELECT 1 FROM categories WHERE slug = ${slug} AND NOT hidden`
    if (!rows.length) return { notFound: true, revalidate: 60 }
    const page = await listProducts(sql, { category: slug })
    return {
        props: { initialList: JSON.parse(JSON.stringify({ category: slug, ...page })) },
        revalidate: 60
    }
}

export default connect(null, matchDispatchToProps)(Products)
