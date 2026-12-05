import { Badge, Box, Button, Circle, Flex, Grid, Skeleton, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { connect, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'

import noProduct from '../../public/no_product.png'

import { getProductsBySubCategory } from '../../store/productsReducer'
import { priceLabel } from '../../utils/productOptions'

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
            marginY={8}>
            {
                [...Array(10).keys()].map(item => (
                    <VStack
                        key={item}
                        justifyContent={'start'}
                        alignItems={'start'}>
                        <Skeleton
                            width={{ base: '160px', md: '220px' }}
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

const FeaturedItem = ({ productId, productName, productPrice,
    productImg, productCat }) => {

    const router = useRouter()

    return (
        <Flex
            rounded={'lg'}
            boxShadow={'lg'}
            overflow={'hidden'}
            flexDirection={'column'}
            justifyContent={'center'}
            transition={'all'}
            p={{base: 1, md: 2}}
            bgColor={'blackAlpha.200'}
            position={'relative'}
            _hover={{ shadow: 'md' }}>

            <Badge
                top={2}
                right={2}
                colorScheme={'orange'}
                fontSize={'xs'}
                px={2}
                variant={'subtle'}
                zIndex={'docked'}
                position={'absolute'}>
                {productCat}
            </Badge>

            <Box
                boxSize={{ base: '150px', md: '200px' }}
                rounded={'lg'}
                alignSelf={'center'}
                position={'relative'}>
                <Image
                    src={productImg}
                    fill
                    style={{ objectFit: 'cover' }}
                    alt={productName} />
            </Box>

            <Text
                fontWeight={'normal'}
                fontSize={'sm'}
                textColor={'text.primary'}
                noOfLines={3}
                paddingTop={2}
                title={productName}>
                {productName}
            </Text>

            <Text
                fontWeight={'semibold'}
                fontSize={'md'}
                textColor={'text.primary'}
                paddingStart={2}
                paddingBottom={2}>
                {productPrice}
            </Text>

            <Button
                variant={'secondary'}
                rounded={'lg'}
                paddingY={6}
                paddingX={{ base: 3, md: 6 }}
                w={'full'}
                fontWeight={'bold'}
                backgroundColor={'#291E0B'}
                textTransform={'uppercase'}
                letterSpacing={'wider'}
                _hover={{
                    bgColor: '#827A6E'
                }}
                onClick={() => {
                    localStorage.setItem('PRODUCT_REF', productId)
                    router.push(`/${productCat}/${productId}`)
                }}>
                View item
            </Button>

        </Flex>
    )
}

const ProductCollection = ({ productState }) => {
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
            rowGap={{ base: 2, lg: 8 }}
            columnGap={{ base: 2, lg: 8 }}
            paddingX={{ base: 1, lg: 0 }}
            marginTop={8}>

            {
                Object.values(data).map((product, index) => (
                    <FeaturedItem
                        key={index}
                        productId={product.pid}
                        productName={product.productName}
                        productPrice={priceLabel(product)}
                        productImg={product.images[0]}
                        productCat={product.category}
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
        switch (index) {
            case 0:
                getProductsBySubCategory(subCategory[index].toLowerCase())
                break
            case 1:
                getProductsBySubCategory(subCategory[index].toLowerCase())
                break
            case 2:
                getProductsBySubCategory(subCategory[index].toLowerCase())
                break
            case 3:
                getProductsBySubCategory(subCategory[index].toLowerCase())
                break
        }
    }

    useEffect(() => {
        fetchSubCategory(0)
    }, [])

    return (
        <Flex
            as={'section'}
            paddingX={{ base: 0, lg: 12 }}
            paddingY={{ base: 8, lg: 16 }}
            flexDirection={'column'}
            justifyContent={'center'}
            alignItems={'center'}>
            <ToastContainer />

            <Text
                fontWeight={'bold'}
                fontSize={{ base: '2xl', lg: '3xl' }}
                textAlign={'center'}
                textColor={'text.primary'}
                paddingX={{ base: 6, lg: 0 }}>
                Our furniture
            </Text>
            <Text
                fontWeight={'medium'}
                fontSize={'sm'}
                textColor={'text.body'}
                marginTop={1}
                textAlign={{ base: 'center' }}
                paddingX={{ base: 6, lg: 0 }}>
                A few favourites from our workshop. Every piece is made to order.
            </Text>

            <Button
                mt={5}
                variant={'outline'}
                borderColor={'border.strong'}
                onClick={() => router.push('/products')}
                _hover={{ borderColor: 'gold.500', color: 'accent.text' }}>
                Shop all furniture
            </Button>

            <Tabs
                align={'center'}
                marginTop={4}
                colorScheme={'orange'}
                variant={{base: 'line', md: 'soft-rounded'}}
                size={{base: 'sm', md: 'md'}}
                onChange={(index) => fetchSubCategory(index)}>
                <TabList
                    paddingX={{ base: 6, lg: 0 }}
                    flexWrap={'wrap'}
                    justifyContent={'center'}>
                    {
                        subCategory.map((item, index) =>
                            <Tab key={index} paddingX={{ base: 2.5, md: 4 }}>{TAB_LABELS[item] || item}</Tab>
                        )
                    }
                </TabList>
                <TabPanels>
                    {
                        subCategory.map((item, index) =>
                            <TabPanel key={index}>
                                <ProductCollection
                                    productState={productState}
                                />
                            </TabPanel>
                        )}
                </TabPanels>
            </Tabs>
        </Flex>
    )
}


export const matchDispatchToProps = dispatch => {
    return {
        getProductsBySubCategory: (subCategory) =>
            dispatch(getProductsBySubCategory(subCategory))
    }
}

export default connect(null, matchDispatchToProps)(Featured)
