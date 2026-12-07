import { Box, Button, Circle, Divider, Flex, HStack, IconButton, Stack, Text, VStack } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { connect, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'
import { fetchProductsByIds } from '../utils/api'
import { Trash } from 'phosphor-react'
import Image from 'next/image'

import emptyFav from '../public/empty_fav.png'
import { deleteFromWishlist } from '../store/wishlistReducer'
import Meta from '../components/meta/Meta';
import { priceLabel } from '../utils/productOptions'
import { useRequireLogin } from '../utils/useRequireLogin'

const WishlistItem = ({ item, onDelete }) => {

    const router = useRouter()

    return (
        <Flex
            justifyContent={'space-between'}
            alignItems={'center'}
            py={4}
            my={4}
            width={'full'}
            flexDirection={{ base: 'column', md: 'row' }}>

            <Flex
                rounded={'lg'}
                overflow={'hidden'}
                marginEnd={4}
                alignItems={'center'}>

                <Box
                    boxSize={'100px'}
                    rounded={'lg'}
                    position={'relative'}>
                    <Image
                        src={item.images[0]}
                        alt={''}
                        fill
                    />
                </Box>

                <VStack
                    alignItems={'start'}
                    marginStart={4}>
                    <Text
                        fontWeight={'normal'}
                        fontSize={'sm'}
                        textColor={'text.primary'}
                        textAlign={'start'}
                        overflow={'hidden'}
                        noOfLines={2}
                        maxWidth={'xs'}
                        textOverflow={'ellipsis'}>
                        {item.productName}
                    </Text>

                    <Text
                        fontWeight={'medium'}
                        fontSize={'md'}
                        textAlign={'start'}
                        textColor={'text.primary'}>
                        {priceLabel(item)}
                    </Text>

                </VStack>
            </Flex>

            <VStack
                alignItems={'end'}
                justifyContent={'space-between'}
                spacing={3}
                display={{ base: 'none', md: 'flex' }}>

                <Button
                    variant={'solid'}
                    marginTop={6}
                    textTransform={'uppercase'}
                    letterSpacing={'wide'}
                    paddingX={4}
                    fontSize={'sm'}
                    onClick={() => {
                        localStorage.setItem('PRODUCT_REF', item.pid)
                        router.push(`/${item.category}/${item.pid}`)
                    }}>
                    View item
                </Button>

                <IconButton
                    aria-label={`Remove ${item.productName} from wishlist`}
                    variant={'ghost'}
                    p={0}
                    onClick={() => {
                        onDelete(item.pid)
                    }}
                    icon={<Trash size={20} color={'#E53E3E'} />}
                />
            </VStack>

            <Stack
                w={'full'}
                alignItems={'end'}
                justifyContent={'space-between'}
                pe={3}
                spacing={12}
                display={{ base: 'flex', md: 'none' }}
                flexDirection={{ base: 'row-reverse' }}>

                <Button
                    variant={'solid'}
                    marginTop={6}
                    textTransform={'uppercase'}
                    letterSpacing={'wide'}
                    paddingX={4}
                    fontSize={'sm'}
                    onClick={() => {
                        localStorage.setItem('PRODUCT_REF', item.pid)
                        router.push(`/${item.category}/${item.pid}`)
                    }}>
                    View item
                </Button>

                <IconButton
                    aria-label={`Remove ${item.productName} from wishlist`}
                    variant={'ghost'}
                    p={0}
                    onClick={() => {
                        onDelete(item.pid)
                    }}
                    icon={<Trash size={20} color={'#E53E3E'} />}
                />
            </Stack>
        </Flex>
    )
}

const Wishlist = ({ addToCart, deleteFromWishlist }) => {

    const router = useRouter()
    const wishlist = useSelector((state) => state.session.profile.wishlist)
    const cart = useSelector((state) => state.session.profile.cart)
    const signedIn = useRequireLogin()
    const [product, setProduct] = useState([])

    useEffect(() => {
        if (!signedIn) return
        fetchProductsByIds(wishlist ? wishlist : [])
            .then(products => setProduct(products))
            .catch(() => setProduct([]))
    }, [signedIn, wishlist])

    function deleteItem(id) {
        deleteFromWishlist(id, wishlist)
        const newList = product.filter((item) => item.pid !== id)
        setProduct(newList)
    }

    if (!signedIn) return null // wait until we know who is signed in

    return (
        <>
            {wishlist?.length === 0 || cart === undefined ?
                <VStack
                    width={'full'}
                    height={'60vh'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    flexDirection={'column'}>
                    <Meta title={'Wishlist | Ka Elton Furniture'} />
                    <Circle
                        bgColor={'bg.illustration'}
                        size={'140px'}>
                        <Image
                            src={emptyFav}
                            alt={'Empty Favorite'}
                            width={100}
                        />
                    </Circle>
                    <Text
                        fontWeight={'medium'}
                        fontSize={'md'}
                        textColor={'text.primary'}>
                        Your wishlist is empty!
                    </Text>
                    <Text
                        fontWeight={'normal'}
                        fontSize={'sm'}
                        textColor={'text.primary'}
                        textAlign={'center'}>
                        See an item you like? Click the &apos;favorite&apos; icon to mark them as favorite.
                    </Text>
                    <Button
                        variant={'solid'}
                        marginTop={10}
                        onClick={() => router.push('/')}>
                        Continue shopping
                    </Button>
                </VStack>
                :
                <Flex
                    as={'section'}
                    width={'full'}
                    justifyContent={{ base: 'start', lg: 'center' }}
                    alignItems={'start'}
                    minHeight={'70vh'}
                    paddingX={{ base: 4, md: 12 }}
                    paddingY={{ base: 4, md: 8 }}
                    backgroundColor={'bg.subtle'}
                    flexDirection={{ base: 'column', lg: 'row' }}>
                    <Meta title={'Wishlist | Ka Elton Furniture'} />
                    <ToastContainer />

                    <VStack
                        flexDirection={'column'}
                        rounded={'lg'}
                        justifyContent={'center'}
                        alignItems={'start'}
                        marginEnd={12}
                        width={{ base: '100%', lg: '45%' }}>

                        <HStack
                            alignItems={'baseline'}
                            justifyContent={'space-between'}
                            w={'full'}>
                            <Text
                                fontWeight={'bold'}
                                fontSize={{ base: 'xl', lg: '2xl' }}
                                textColor={'text.primary'}>
                                Your Wishlist
                            </Text>

                            <Text
                                fontWeight={'semibold'}
                                fontSize={'xs'}
                                textColor={'text.muted'}>
                                {`${wishlist ? wishlist.length : 'No'} items in wishlist`}
                            </Text>
                        </HStack>

                        {
                            product.map((p, i) => (
                                <Box
                                    key={p.pid}
                                    w={'full'}>
                                    <WishlistItem
                                        item={p}
                                        onDelete={deleteItem}
                                    />
                                    {
                                        i !== product.length - 1 &&
                                        <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'1px'} />
                                    }
                                </Box>
                            ))
                        }
                    </VStack>
                </Flex>
            }
        </>
    )
}

export const matchDispatchToProps = dispatch => {
    return {
        deleteFromWishlist: (productId, wishlist) =>
            dispatch(deleteFromWishlist(productId, wishlist))
    }
}


export default connect(null, matchDispatchToProps)(Wishlist)