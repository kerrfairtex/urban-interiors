import { Box, Button, Circle, Divider, Flex, HStack, IconButton, Spinner, Stack, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductsByIds } from '../utils/api'
import { deliveryFee, feeLabel, listAreas, useDelivery } from '../utils/delivery'
import { describeSelection, peso } from '../utils/productOptions'
import { Minus, Plus, Trash } from 'phosphor-react'
import { increaseQuantity, decreaseQuantity, deleteFromCart } from '../store/cartReducer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'
import { useRouter } from 'next/router'

import emptyCart from '../public/empty_cart.png'
import Meta from '../components/meta/Meta'
import { authHref } from '../utils/authReturn'

const CartItem = ({ item, cart, onDelete }) => {

    const cartProduct = cart.items[item.pid]

    const dispatch = useDispatch()

    return (
        <Flex
            justifyContent={'space-between'}
            alignItems={{ base: 'start', md: 'center' }}
            p={4}
            mb={4}
            width={'full'}
            flexDirection={{ base: 'column', md: 'row' }}>

            <Flex
                rounded={'lg'}
                overflow={'hidden'}
                marginEnd={4}
                position={'relative'}
                alignItems={'center'}>

                <Box
                    boxSize={'100px'}
                    rounded={'lg'}
                    position={'relative'}>
                    <Image
                        src={item.images[0]}
                        alt={''}
                        fill
                        sizes={'100px'}
                        style={{ objectFit: 'cover' }}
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
                    {cartProduct?.options &&
                        <Text fontSize={'xs'} textColor={'text.secondary'} maxWidth={'xs'}>
                            {describeSelection(cartProduct.options)}
                        </Text>}

                    <Text
                        fontWeight={'medium'}
                        fontSize={'md'}
                        textAlign={'start'}
                        textColor={'text.primary'}>
                        {peso(cartProduct?.unitPrice ?? item.productPrice)}
                    </Text>

                </VStack>
            </Flex>

            <VStack
                alignItems={'end'}
                justifyContent={'space-between'}
                spacing={3}
                display={{ base: 'none', md: 'flex' }}>
                <HStack
                    spacing={3}>
                    <Button
                        aria-label={'Decrease quantity'}
                        variant={'solid'}
                        rounded={'md'}
                        bgColor={'transparent'} color={'accent.text'}
                        p={1}
                        _hover={{
                            bgColor: 'none'
                        }}
                        _active={{
                            bgColor: 'none'
                        }}
                        onClick={() => {
                            if (cartProduct.quantity > 1)
                                dispatch(decreaseQuantity(item.pid, item.productPrice, cart))
                        }}>
                        <Minus size={16} weight={'bold'} alt={'decrease item'} />
                    </Button>
                    <Text
                        fontWeight={'semibold'}>
                        {cartProduct.quantity}
                    </Text>
                    <Button
                        aria-label={'Increase quantity'}
                        variant={'solid'}
                        rounded={'md'}
                        bgColor={'transparent'} color={'accent.text'}
                        borderWidth={1}
                        p={2}
                        _hover={{
                            bgColor: 'none'
                        }}
                        _active={{
                            bgColor: 'none'
                        }}
                        onClick={() => dispatch(increaseQuantity(item.pid, item.productPrice, cart))}>
                        <Plus size={16} weight={'bold'} alt={'increase item'} />
                    </Button>
                </HStack>

                <IconButton
                    aria-label={`Remove ${item.productName} from cart`}
                    variant={'ghost'}
                    p={0}
                    onClick={() => {
                        // Take it off the list only once the server has removed it, so the list and totals agree.
                        dispatch(deleteFromCart(item.pid))
                            .then(removed => { if (removed) onDelete(item.pid) })
                    }}
                    icon={<Trash size={20} color={'#E53E3E'} />}
                />
            </VStack>

            <Stack
                w={'full'}
                justifyContent={'space-between'}
                spacing={3}
                mt={6}
                display={{ base: 'flex', md: 'none' }}
                direction={{ base: 'row-reverse', lg: 'column' }}>
                <HStack
                    spacing={3}>
                    <Button
                        aria-label={'Decrease quantity'}
                        variant={'solid'}
                        rounded={'md'}
                        bgColor={'transparent'} color={'accent.text'}
                        p={1}
                        _hover={{
                            bgColor: 'none'
                        }}
                        _active={{
                            bgColor: 'none'
                        }}
                        onClick={() => {
                            if (cartProduct.quantity > 1)
                                dispatch(decreaseQuantity(item.pid, item.productPrice, cart))
                        }}>
                        <Minus size={16} weight={'bold'} alt={'decrease item'} />
                    </Button>
                    <Text
                        fontWeight={'semibold'}>
                        {cartProduct.quantity}
                    </Text>
                    <Button
                        aria-label={'Increase quantity'}
                        variant={'solid'}
                        rounded={'md'}
                        bgColor={'transparent'} color={'accent.text'}
                        borderWidth={1}
                        p={2}
                        _hover={{
                            bgColor: 'none'
                        }}
                        _active={{
                            bgColor: 'none'
                        }}
                        onClick={() => dispatch(increaseQuantity(item.pid, item.productPrice, cart))}>
                        <Plus size={16} weight={'bold'} alt={'increase item'} />
                    </Button>
                </HStack>

                <IconButton
                    aria-label={`Remove ${item.productName} from cart`}
                    variant={'ghost'}
                    p={0}
                    onClick={() => {
                        // Take it off the list only once the server has removed it, so the list and totals agree.
                        dispatch(deleteFromCart(item.pid))
                            .then(removed => { if (removed) onDelete(item.pid) })
                    }}
                    icon={<Trash size={20} color={'#E53E3E'} />}
                />
            </Stack>
        </Flex>
    )
}

const Cart = () => {

    const router = useRouter()
    const cart = useSelector((state) => state.session.profile.cart)
    const sessionLoaded = useSelector((state) => state.session.profile.isLoaded)
    // Only signed-in customers have a cart, so visitors are asked to sign in instead.
    const signedOut = useSelector((state) => state.session.profile.isEmpty)
    const delivery = useDelivery()
    const fee = deliveryFee(cart?.totalPrice || 0, delivery)
    const [product, setProduct] = useState([])
    // The server always renders the spinner, but the browser may already hold a saved session.
    // Show the spinner first here too, so the page matches the server's HTML, then switch.
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    useEffect(() => {
        // Ignore answers that arrive after the cart has changed again (out of order on slow
        // connections), and keep only pieces still in the cart, so every row has its cart line.
        let current = true
        const items = cart ? cart.items : {}
        fetchProductsByIds(Object.keys(items))
            .then(products => { if (current) setProduct(products.filter(p => items[p.pid])) })
            .catch(() => { if (current) setProduct([]) })
        return () => { current = false }
    }, [cart])

    function deleteItem(id) {
        const newList = product.filter((item) => item.pid !== id)
        setProduct(newList)
    }

    // The saved cart is restored in the browser; don't flash "empty" before that.
    if (!mounted || !sessionLoaded) return <VStack width={'full'} height={'60vh'} justifyContent={'center'}><Spinner /></VStack>

    return (
        <>
            {
                product.length === 0 || cart === undefined ?
                    <VStack
                        width={'full'}
                        height={'60vh'}
                        justifyContent={'center'}
                        alignItems={'center'}
                        flexDirection={'column'}>
                        <Meta title={'Cart | Ka Elton Furniture'} />
                        <ToastContainer />

                        <Circle
                            bgColor={'bg.illustration'}
                            size={'140px'}>
                            <Image
                                src={emptyCart}
                                alt={'Empty cart'}
                                width={100}
                            />
                        </Circle>
                        <Text
                            as={'h1'}
                            fontWeight={'medium'}
                            fontSize={'md'}
                            textColor={'text.primary'}>
                            {signedOut ? 'Log in to see your cart' : 'Your shopping cart is empty!'}
                        </Text>
                        <Text
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            textColor={'text.primary'}
                            textAlign={'center'}
                            paddingX={4}>
                            {signedOut
                                ? 'Sign in or create an account to add pieces to your cart and order.'
                                : 'Discover our best offers by exploring our categories'}
                        </Text>
                        {signedOut ?
                            <VStack spacing={2} marginTop={8} width={'full'} maxW={'280px'}>
                                <Button variant={'solid'} width={'full'}
                                    onClick={() => router.push(authHref('login', { next: '/cart', reason: 'cart' }))}>
                                    Sign in
                                </Button>
                                <Button variant={'secondary'} width={'full'}
                                    onClick={() => router.push(authHref('signup', { next: '/cart', reason: 'cart' }))}>
                                    Create account
                                </Button>
                                <Button variant={'quiet'} width={'full'} onClick={() => router.push('/')}>
                                    Continue shopping
                                </Button>
                            </VStack>
                            :
                            <Button
                                variant={'solid'}
                                marginTop={10}
                                onClick={() => router.replace('/')}>
                                Continue shopping
                            </Button>}
                    </VStack>
                    :
                    <Flex
                        as={'section'}
                        width={'full'}
                        justifyContent={'center'}
                        alignItems={'start'}
                        minHeight={'70vh'}
                        paddingX={{ base: 4, lg: 12 }}
                        paddingY={{ base: 4, lg: 8 }}
                        backgroundColor={'bg.subtle'}
                        flexDirection={{ base: 'column', lg: 'row' }}>
                        <Meta title={'Cart | Ka Elton Furniture'} />

                        <VStack
                            flexDirection={'column'}
                            justifyContent={'center'}
                            alignItems={'start'}
                            marginEnd={12}
                            width={{ base: '100%', lg: '45%' }}>

                            <HStack
                                alignItems={'baseline'}
                                justifyContent={'space-between'}
                                w={'full'}
                                py={2}>
                                <Text
                                    fontWeight={'bold'}
                                    fontSize={{base: 'xl', lg: '2xl'}}
                                    textColor={'text.primary'}>
                                    Your Cart
                                </Text>

                                <Text
                                    fontWeight={'semibold'}
                                    fontSize={'xs'}
                                    textColor={'text.muted'}>
                                    {`${cart ? cart.totalItems : 'No'} items in cart`}
                                </Text>
                            </HStack>

                            {
                                product.map((p, i) => (
                                    <Box
                                        key={p.pid}
                                        w={'full'}>
                                        <CartItem
                                            item={p}
                                            cart={cart}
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

                        <VStack
                            backgroundColor={'bg.muted'}
                            rounded={'lg'}
                            width={{ base: '100%', lg: '25%' }}
                            paddingX={6}
                            paddingTop={4}
                            marginTop={6}
                            alignItems={'start'}
                            paddingBottom={6}>
                            <Text
                                fontWeight={'bold'}
                                textColor={'text.primary'}
                                fontSize={'md'}
                                textAlign={'start'}>
                                Summary
                            </Text>
                            <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'1px'} />
                            <Flex
                                justifyContent={'space-between'}
                                width={'full'}
                                py={2}
                                alignItems={'center'}>
                                <Text
                                    fontWeight={'normal'}
                                    textColor={'text.primary'}
                                    fontSize={'sm'}>
                                    Subtotal
                                </Text>
                                <Text
                                    fontWeight={'normal'}
                                    textColor={'text.primary'}>
                                    {peso(cart?.totalPrice)}
                                </Text>
                            </Flex>
                            <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'1px'} />
                            <Flex
                                justifyContent={'space-between'}
                                width={'full'}
                                py={2}
                                alignItems={'center'}>
                                <Text
                                    fontWeight={'normal'}
                                    textColor={'text.primary'}
                                    fontSize={'sm'}>
                                    Delivery
                                </Text>
                                <Text
                                    fontWeight={'normal'}
                                    textColor={'text.primary'}>
                                    {delivery ? feeLabel(fee) : '…'}
                                </Text>
                            </Flex>
                            {fee > 0 && delivery?.freeAreas?.length > 0 &&
                                <Text fontSize={'xs'} color={'text.secondary'} alignSelf={'start'} paddingBottom={2}>
                                    Free delivery to {listAreas(delivery.freeAreas)}. Enter your town at checkout.
                                </Text>}
                            {delivery?.freeOver && fee > 0 &&
                                <Text fontSize={'xs'} color={'text.secondary'} alignSelf={'start'} paddingBottom={2}>
                                    Add {peso(delivery.freeOver - (cart?.totalPrice || 0))} more for free delivery.
                                </Text>}
                            <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'1px'} />
                            <Flex
                                justifyContent={'space-between'}
                                width={'full'}
                                py={2}
                                alignItems={'center'}>
                                <Text
                                    fontWeight={'normal'}
                                    textColor={'text.primary'}
                                    fontSize={'sm'}>
                                    Total
                                </Text>
                                <Text
                                    fontWeight={'medium'}
                                    textColor={'text.primary'}>
                                    {delivery ? `${peso((cart?.totalPrice || 0) + fee)}` : '…'}
                                </Text>
                            </Flex>

                            <Button
                                variant={'solid'}
                                w={'full'}
                                marginY={10}
                                onClick={() => router.push('/checkout')}>
                                Checkout
                            </Button>
                            <Button
                                variant={'ghost'}
                                borderWidth={1}
                                borderColor={'border.strong'}
                                w={'full'}
                                paddingY={6}
                                onClick={() => router.push('/')}>
                                Continue shopping
                            </Button>
                        </VStack>
                    </Flex>
            }
        </>
    )
}

export default Cart