import { useEffect, useState } from 'react'
import { connect, useSelector } from 'react-redux'
import { Box, Button, Flex, Grid, Select, Skeleton, Text, VStack } from '@chakra-ui/react'

import Meta from '../components/meta/Meta'
import ProductItem from '../components/product/ProductItem'
import { getProducts, hasList } from '../store/productsReducer'
import { useCategories } from '../utils/categories'
import { priceLabel } from '../utils/productOptions'

const ProductsPage = ({ getProducts }) => {
    const CATEGORIES = useCategories()
    const [category, setCategory] = useState('')
    const list = useSelector((state) => state.products)
    const { isFetching, isLoaded, error, data, lastVisible, endOfData } = list
    const products = Object.values(data || {})
    const listReady = hasList(list, category)

    // Coming back (e.g. with Back) keeps the list already loaded, so the page returns to the same spot.
    useEffect(() => {
        if (!listReady) getProducts(category, {}, null)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [category, getProducts])

    return (
        <Box as="section" bg="bg.subtle" minH="70vh" px={{ base: 5, md: 10, lg: 16 }} py={{ base: 10, md: 14 }}>
            <Meta
                title="Shop Furniture | Ka Elton Furniture"
                description="Explore handcrafted furniture for every room, made for the way you live."
            />

            <Flex direction={{ base: 'column', md: 'row' }} align={{ base: 'stretch', md: 'end' }} justify="space-between" gap={6}>
                <Box>
                    <Text as="h1" color="text.primary" fontSize={{ base: '3xl', md: '5xl' }} fontWeight="semibold" letterSpacing="-0.015em">
                        Shop all furniture
                    </Text>
                    <Text color="text.secondary" fontSize={{ base: 'sm', md: 'md' }} mt={3} maxW="xl">
                        Beds, tables, cabinets and doors in solid wood, made to order in Ronda.
                    </Text>
                </Box>

                <Select
                    aria-label="Filter products by category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    maxW={{ base: 'full', md: '260px' }}
                    bg="bg.surface"
                    borderColor="border.strong"
                    focusBorderColor="accent.solid"
                >
                    <option value="">All categories</option>
                    {CATEGORIES.map((item) => (
                        <option key={item.slug} value={item.slug}>{item.title}</option>
                    ))}
                </Select>
            </Flex>

            <Flex justify="space-between" align="center" mt={10} mb={4}>
                <Text color="text.secondary" fontSize="sm">
                    {isLoaded && !isFetching ? `${products.length} ${products.length === 1 ? 'piece' : 'pieces'}` : 'Explore the collection'}
                </Text>
            </Flex>

            {error ? (
                <Text role="alert" color="danger.text" py={12}>We couldn&apos;t load the collection. Please try again.</Text>
            ) : isFetching && products.length === 0 ? (
                <Grid templateColumns={{ base: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }} gap={{ base: 4, md: 6 }}>
                    {Array.from({ length: 8 }, (_, index) => (
                        <VStack key={index} align="stretch" spacing={3}>
                            <Skeleton aspectRatio="1" borderRadius="lg" />
                            <Skeleton h="4" w="4/5" />
                            <Skeleton h="4" w="2/5" />
                        </VStack>
                    ))}
                </Grid>
            ) : products.length === 0 ? (
                <Text color="text.secondary" py={16}>No products found in this category yet.</Text>
            ) : (
                <>
                    <Grid templateColumns={{ base: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }} gap={{ base: 4, md: 6 }}>
                        {products.map((product) => (
                            <ProductItem
                                key={product.pid}
                                productId={product.pid}
                                productTitle={product.productName}
                                productImg={product.images[0]}
                                productPrice={priceLabel(product)}
                                productCategory={product.category}
                            />
                        ))}
                    </Grid>

                    {!endOfData && (
                        <Flex justify="center" mt={10}>
                            <Button
                                variant="outline"
                                borderColor="border.strong"
                                isLoading={isFetching}
                                onClick={() => getProducts(category, data, lastVisible)}
                                _hover={{ borderColor: 'accent.solid', color: 'accent.text' }}
                            >
                                Load more
                            </Button>
                        </Flex>
                    )}
                </>
            )}
        </Box>
    )
}

const mapDispatchToProps = (dispatch) => ({
    getProducts: (category, data, lastVisible) => dispatch(getProducts(category, data, lastVisible))
})

export default connect(null, mapDispatchToProps)(ProductsPage)
