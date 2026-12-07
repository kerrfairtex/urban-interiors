import { Box, Button, Circle, Flex, Grid, Skeleton, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import NextLink from 'next/link'
import { useEffect } from 'react'
import { connect, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'

import noProduct from '../../public/no_product.png'

import { getProductsBySubCategory } from '../../store/productsReducer'
import { priceLabel } from '../../utils/productOptions'
import { titleFor, useCategories } from '../../utils/categories'

const LoadingSkeleton = () => {
    return (
        <Grid
            gridTemplateColumns={{
                base: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
                lg: 'repeat(5, minmax(0, 1fr))'
            }}
            rowGap={{ base: 6, lg: 10 }}
            columnGap={{ base: 3, lg: 6 }}
            marginY={8}>
            {
                [...Array(10).keys()].map(item => (
                    <VStack
                        key={item}
                        justifyContent={'start'}
                        alignItems={'start'}>
                        <Skeleton
                            width={'full'}
                            sx={{ aspectRatio: '1 / 1' }}
                            rounded={'sm'}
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

// A product: square photo, then name and price. The whole card opens the product.
const FeaturedItem = ({ productId, productName, productPrice,
    productImg, productCat, catTitle }) => (
    <Box
        as={NextLink}
        href={`/${productCat}/${productId}`}
        onClick={() => localStorage.setItem('PRODUCT_REF', productId)}
        display={'flex'}
        flexDirection={'column'}
        role={'group'}
        rounded={'sm'}
        _focusVisible={{ outline: '2px solid', outlineColor: 'accent.solid', outlineOffset: '3px' }}>
        <Box position={'relative'} width={'full'} rounded={'sm'} overflow={'hidden'} bg={'bg.muted'} sx={{ aspectRatio: '1 / 1' }}>
            <Image
                src={productImg}
                fill
                sizes={'(min-width: 62em) 18vw, (min-width: 48em) 30vw, 48vw'}
                style={{ objectFit: 'cover' }}
                alt={productName} />
        </Box>

        <Text fontSize={'xs'} color={'text.muted'} marginTop={3} noOfLines={1}>
            {catTitle}
        </Text>
        <Text
            fontSize={{ base: 'sm', md: 'md' }}
            color={'text.primary'}
            lineHeight={1.35}
            noOfLines={2}
            marginTop={0.5}
            title={productName}
            _groupHover={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            {productName}
        </Text>
        <Text fontWeight={'bold'} fontSize={{ base: 'sm', md: 'md' }} color={'text.primary'} marginTop={1}>
            {productPrice}
        </Text>
    </Box>
)

const ProductCollection = ({ productState }) => {
    const categories = useCategories()
    const { isLoading, isFetching, isLoaded, error, data }
        = productState

    if (isFetching) return <LoadingSkeleton />

    if (isLoaded && Object.values(data).length === 0) {
        return (
            <VStack
                width={'full'}
                height={'60vh'}
                justifyContent={'center'}
                alignItems={'center'}
                flexDirection={'column'}>

                <Circle
                    bgColor={'bg.illustration'}
                    size={'150px'}>
                    <Image
                        src={noProduct}
                        alt={''}
                        width={100}
                    />
                </Circle>

                <Text
                    fontWeight={'bold'}
                    fontSize={'2xl'}
                    textColor={'text.primary'}>
                    Nothing here yet
                </Text>

                <Text
                    fontWeight={'medium'}
                    fontSize={'md'}
                    textColor={'text.primary'}
                    noOfLines={3}
                    maxW={'md'}>
                    We&apos;re adding pieces to this collection. Have a look at all our furniture in the meantime.
                </Text>

            </VStack>
        )
    }

    return (
        <Grid
            gridTemplateColumns={{
                base: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
                lg: 'repeat(5, minmax(0, 1fr))'
            }}
            rowGap={{ base: 6, lg: 10 }}
            columnGap={{ base: 3, lg: 6 }}
            marginTop={8}
            textAlign={'start'}>

            {
                Object.values(data).map((product, index) => (
                    <FeaturedItem
                        key={index}
                        productId={product.pid}
                        productName={product.productName}
                        productPrice={priceLabel(product)}
                        productImg={product.images[0]}
                        productCat={product.category}
                        catTitle={titleFor(categories, product.category)}
                    />
                ))
            }
        </Grid>
    )
}

const Featured = ({ getProductsBySubCategory }) => {
    const subCategory = ['Trending', 'Featured', 'On Sale', 'New Arrival']
    const TAB_LABELS = { 'Trending': 'Popular', 'Featured': 'Our picks', 'On Sale': 'On sale', 'New Arrival': 'New arrivals' }

    const productState = useSelector((state) => state.products)

    const fetchSubCategory = (index) => {
        getProductsBySubCategory(subCategory[index].toLowerCase())
    }

    useEffect(() => {
        getProductsBySubCategory('trending')
    }, [getProductsBySubCategory])

    return (
        <Box
            as={'section'}
            aria-labelledby={'featured-title'}
            paddingX={{ base: 5, md: 8, lg: 12 }}
            paddingY={{ base: 10, lg: 16 }}>
            <ToastContainer />

            <Flex justifyContent={'space-between'} alignItems={'end'} gap={4} flexWrap={'wrap'}>
                <Box>
                    <Text id={'featured-title'} as={'h2'} fontSize={{ base: '2xl', lg: '4xl' }} color={'text.primary'}>
                        Our furniture
                    </Text>
                    <Text fontSize={{ base: 'sm', md: 'md' }} color={'text.body'} marginTop={1}>
                        A few favourites from our workshop. Every piece is made to order.
                    </Text>
                </Box>
                <Button as={NextLink} href={'/products'} variant={'secondary'}>
                    Shop all furniture
                </Button>
            </Flex>

            <Tabs
                marginTop={6}
                variant={'line'}
                size={{ base: 'sm', md: 'md' }}
                onChange={(index) => fetchSubCategory(index)}>
                <TabList overflowX={'auto'} overflowY={'hidden'} borderColor={'border.default'}>
                    {
                        subCategory.map((item, index) =>
                            <Tab key={index} paddingX={{ base: 3, md: 4 }} fontWeight={'bold'} color={'text.secondary'} whiteSpace={'nowrap'}
                                _selected={{ color: 'accent.text', borderColor: 'accent.solid' }}>
                                {TAB_LABELS[item] || item}
                            </Tab>
                        )
                    }
                </TabList>
                <TabPanels>
                    {
                        subCategory.map((item, index) =>
                            <TabPanel key={index} paddingX={0}>
                                <ProductCollection
                                    productState={productState}
                                />
                            </TabPanel>
                        )}
                </TabPanels>
            </Tabs>
        </Box>
    )
}


export const matchDispatchToProps = dispatch => {
    return {
        getProductsBySubCategory: (subCategory) =>
            dispatch(getProductsBySubCategory(subCategory))
    }
}

export default connect(null, matchDispatchToProps)(Featured)
