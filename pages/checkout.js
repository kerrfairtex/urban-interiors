import { Box, Button, color, Divider, Flex, Input, Link, Stack, Text, useDisclosure, VStack } from '@chakra-ui/react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'
import { CheckoutValidation } from '../utils/validate'
import Image from 'next/image'
import { useRouter } from 'next/router'
import NextLink from 'next/link'

import { fetchProductsByIds } from '../utils/api'
import { deliveryFee, feeLabel, freeAreaFor, listAreas, useDelivery } from '../utils/delivery'
import { describeSelection, peso } from '../utils/productOptions'
import Meta from '../components/meta/Meta'
import { addOrder } from '../store/orderReducer'
import { useRequireLogin } from '../utils/useRequireLogin'

const CartItem = ({ item }) => {

    return (
        <Flex
            justifyContent={'space-between'}
            alignItems={'center'}
            py={4}
            width={'full'}>

            <Flex
                rounded={'lg'}
                overflow={'hidden'}
                marginEnd={4}
                alignItems={'center'}>

                <Image
                    src={item.images[0]}
                    alt={''}
                    width={50}
                    height={50}
                />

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
                    {item.options &&
                        <Text fontSize={'xs'} textColor={'text.secondary'} maxWidth={'xs'}>
                            {describeSelection(item.options)}
                        </Text>}

                    <Text
                        fontWeight={'medium'}
                        fontSize={'sm'}
                        textAlign={'start'}
                        textColor={'text.primary'}>
                        {peso(item.productPrice)}
                    </Text>

                </VStack>
            </Flex>
            <Text
                textAlign={'end'}
                fontWeight={'thin'}
                fontSize={'xl'}>
                {`x${item.quantity}`}
            </Text>
        </Flex>
    )
}

const Checkout = () => {

    const router = useRouter()
    const uid = useSelector((state) => state.session.auth.uid)
    const fullname = useSelector((state) => state.session.profile.displayName)
    const email = useSelector((state) => state.session.profile.email)
    const signedIn = useRequireLogin()

    const [userData, setUserData] = useState({
        uid,
        email,
        fullname,
        phone: '',
        state: '',
        city: '',
        address: ''
    })
    const [errors, setErrors] = useState({})
    const dispatch = useDispatch()

    const cart = useSelector((state) => state.session.profile.cart)
    const delivery = useDelivery()
    // Free-delivery towns are matched against the City / town field as it is typed.
    const fee = deliveryFee(cart?.totalPrice || 0, delivery, userData.city)
    const freeArea = freeAreaFor(userData.city, delivery)
    const areas = delivery?.freeAreas || []

    const [product, setProduct] = useState([])
    const [placing, setPlacing] = useState(false)

    const handleFormChange = (e) => {
        const { name, value } = e.target
        setUserData(data => ({ ...data, [name]: value }))
    }

    // The session may arrive after the first render; fill in the name and email then.
    useEffect(() => {
        if (uid) setUserData(data => ({ ...data, uid, email: data.email || email, fullname: data.fullname || fullname }))
    }, [uid, email, fullname])

    useEffect(() => {
        if (!signedIn) return
        let current = true
        const items = cart ? cart.items : {}
        fetchProductsByIds(Object.keys(items))
            .then(products => current && setProduct(products
                .filter(p => items[p.pid])
                .map(p => ({
                    ...p,
                    quantity: items[p.pid].quantity,
                    productPrice: items[p.pid].unitPrice ?? p.productPrice,
                    options: items[p.pid].options,
                    colorName: items[p.pid].color?.name,
                    colorValue: items[p.pid].color?.value
                }))))
            .catch(() => { if (current) setProduct([]) })
        return () => { current = false }
    }, [cart, signedIn])

    // No online payment: the order is recorded as Pending and the store follows up with the customer.
    const placeOrder = async () => {
        setPlacing(true)
        const order = await dispatch(addOrder(userData))
        setPlacing(false)
        if (order) router.push(`/success?ref=${encodeURIComponent(order.ref)}`)
    }

    if (!signedIn) return null // wait until we know who is signed in

    return (
        <Flex
            as={'section'}
            paddingX={{ base: 6, lg: 12 }}
            paddingY={{ base: 6, lg: 8 }}
            flexDirection={'column'}>
            <Meta title={'Checkout | Ka Elton Furniture'} />
            <ToastContainer />

            <Text
                color={'accent.text'}
                fontSize={'xl'}
                fontWeight={'semibold'}>
                Checkout
            </Text>

            <Stack
                direction={{ base: 'column-reverse', lg: 'row' }}>
                <Flex
                    width={{ base: 'full', lg: '60%' }}
                    flexDirection={'column'}>
                    <Text
                        marginTop={8}
                        color={'text.primary'}
                        fontWeight={'normal'}>
                        Shipping Information
                    </Text>

                    <Divider mt={2} orientation='horizontal' h={'.1px'} bgColor={'bg.emphasis'} />

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={6}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Full name
                        </Text>

                        <Input
                            name={'fullname'}
                            placeholder={'Awesome User'}
                            _placeholder={{ fontSize: 'sm' }}
                            value={userData.fullname}
                            focusBorderColor={'accent.solid'}
                            _focus={{ transform: 'scale(1.01)' }}
                            size={'md'}
                            onChange={handleFormChange}
                        />

                        {errors.fullname &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.fullname}
                            </Text>
                        }
                    </VStack>

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={6}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Phone
                        </Text>

                        <Input
                            name={'phone'}
                            placeholder={'+2348123456789'}
                            _placeholder={{ fontSize: 'sm' }}
                            value={userData.phone}
                            focusBorderColor={'accent.solid'}
                            _focus={{ transform: 'scale(1.01)' }}
                            size={'md'}
                            onChange={handleFormChange}
                        />

                        {errors.phone &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.phone}
                            </Text>
                        }
                    </VStack>

                    <Stack
                        direction={'row'}
                        marginTop={6}
                        spacing={{base: 3, lg: 6}}>
                        <VStack
                            width={'full'}
                            alignItems={'start'}
                            spacing={'2px'}>
                            <Text
                                textColor={'text.primary'}
                                fontWeight={'medium'}
                                fontSize={'sm'}>
                                Province
                            </Text>

                            <Input
                                name={'state'}
                                placeholder={'e.g. Cebu'}
                                _placeholder={{ fontSize: 'sm' }}
                                value={userData.state}
                                focusBorderColor={'accent.solid'}
                                _focus={{ transform: 'scale(1.01)' }}
                                size={'md'}
                                onChange={handleFormChange}
                            />

                            {errors.state &&
                                <Text
                                    textColor={'danger.text'}
                                    fontWeight={'light'}
                                    fontSize={'xs'}>
                                    {errors.state}
                                </Text>
                            }
                        </VStack>

                        <VStack
                            width={'full'}
                            alignItems={'start'}
                            spacing={'2px'}>
                            <Text
                                textColor={'text.primary'}
                                fontWeight={'medium'}
                                fontSize={'sm'}>
                                City / town
                            </Text>

                            <Input
                                name={'city'}
                                placeholder={'e.g. Ronda'}
                                list={'free-delivery-towns'}
                                autoComplete={'address-level2'}
                                _placeholder={{ fontSize: 'sm' }}
                                value={userData.city}
                                focusBorderColor={'accent.solid'}
                                _focus={{ transform: 'scale(1.01)' }}
                                size={'md'}
                                onChange={handleFormChange}
                            />

                            {errors.city &&
                                <Text
                                    textColor={'danger.text'}
                                    fontWeight={'light'}
                                    fontSize={'xs'}>
                                    {errors.city}
                                </Text>
                            }
                            <datalist id={'free-delivery-towns'}>
                                {areas.map(a => <option key={a} value={a} />)}
                            </datalist>
                            {freeArea
                                ? <Text fontSize={'xs'} color={'success.text'} fontWeight={'medium'}>Free delivery to {freeArea}!</Text>
                                : areas.length > 0 &&
                                <Text fontSize={'xs'} color={'text.secondary'}>Free delivery to {listAreas(areas)}.</Text>}
                        </VStack>
                    </Stack>

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={6}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Address
                        </Text>

                        <Input
                            name={'address'}
                            placeholder={'street number, name, landmark, etc'}
                            _placeholder={{ fontSize: 'sm' }}
                            value={userData.address}
                            focusBorderColor={'accent.solid'}
                            _focus={{ transform: 'scale(1.01)' }}
                            size={'md'}
                            onChange={handleFormChange}
                        />

                        {errors.address &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.address}
                            </Text>
                        }
                    </VStack>

                    <Button
                        isLoading={placing}
                        isDisabled={product.length === 0}
                        loadingText={'Placing order'}
                        variant={'solid'}
                        width={{base: 'full', lg: '40%'}}
                        marginTop={10}
                        paddingY={5}
                        onClick={(e) => {
                            e.preventDefault();
                            let errors = CheckoutValidation(
                                userData.fullname.trim(),
                                userData.phone.trim(),
                                userData.state.trim(),
                                userData.city.trim(),
                                userData.address.trim()
                            )
                            if (Object.keys(errors).length === 0) {
                                setErrors({})
                                placeOrder()
                            } else {
                                setErrors(errors);
                            }
                        }}>
                        Place order
                    </Button>
                    <Text fontSize={'xs'} color={'text.secondary'} marginTop={3} maxWidth={'md'}>
                        No payment is taken now. We’ll contact you to confirm your order, payment and delivery date.
                        By placing an order you agree to our{' '}
                        <Link as={NextLink} href={'/terms'} color={'accent.text'} textDecoration={'underline'}>Terms</Link> and{' '}
                        <Link as={NextLink} href={'/privacy'} color={'accent.text'} textDecoration={'underline'}>Privacy Policy</Link>.
                    </Text>
                </Flex>

                <Box>
                    <Divider orientation={'vertical'} mx={8} width={'.3px'} height={'full'} bgColor={'bg.emphasis'} />
                </Box>

                <Flex
                    width={{ base: 'full', lg: '40%' }}
                    flexDirection={'column'}>
                    <Text
                        fontWeight={'normal'}
                        textColor={'text.primary'}
                        marginTop={8}
                        textAlign={'start'}>
                        Summary
                    </Text>
                    <Divider mt={2} orientation={'horizontal'} bgColor={'bg.emphasis'} height={'.1px'} />

                    {
                        product.map((item, i) => (
                            <Box key={item.pid}>
                                <CartItem
                                    item={item}
                                />
                                {i !== product.length - 1 &&
                                    <Divider orientation={'horizontal'}
                                        bgColor={'bg.emphasis'} h={'.1px'} />
                                }
                            </Box>
                        ))
                    }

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
                            textColor={'text.primary'}
                            fontSize={'sm'}>
                            {peso(cart?.totalPrice)}
                        </Text>
                    </Flex>
                    <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'.1px'} />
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
                            textColor={'text.primary'}
                            fontSize={'sm'}>
                            {delivery ? feeLabel(fee) : '…'}
                        </Text>
                    </Flex>
                    <Divider orientation={'horizontal'} bgColor={'bg.emphasis'} height={'.1px'} />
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

                </Flex>
            </Stack>

        </Flex>
    )
}

export default Checkout
