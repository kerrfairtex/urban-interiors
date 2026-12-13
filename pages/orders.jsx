import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Box, Button, Circle, Divider, Flex, FormControl, FormLabel, Radio, RadioGroup, Skeleton, Stack, Text, Textarea, VStack
} from '@chakra-ui/react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { connect, useSelector } from 'react-redux'
import { Circle as CircleIcon } from 'phosphor-react'
import { cancelOrder, retrieveOrders } from '../store/orderReducer'

import emptyOrder from '../public/package.png'
import { useRouter } from 'next/router'
import Meta from '../components/meta/Meta'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'
import { describeSelection, peso } from '../utils/productOptions'
import OrderTimeline from '../components/order/OrderTimeline'
import { CANCEL_REASONS, CUSTOMER_CANCELLABLE } from '../utils/orderTracking'
import { useRequireLogin } from '../utils/useRequireLogin'

const InfoText = ({ subtitle, info, color }) => {
    return (
        <VStack spacing={0}
            alignItems={'start'}>
            <Text
                fontWeight={'medium'}
                fontSize={'xs'}
                textColor={'text.muted'}
                textAlign={'start'}>
                {subtitle}
            </Text>
            <Text
                fontWeight={'semibold'}
                fontSize={'sm'}
                textColor={color}>
                {info}
            </Text>
        </VStack>
    )
}

const OrderItem = ({ order }) => {
    const router = useRouter()

    return (
        <Flex
            justifyContent={'start'}
            alignItems={'start'}
            padding={{base: 6, lg: 8}}
            width={'full'}
            flexDirection={'column'}>

            <Flex
                justifyContent={'space-between'}
                width={'full'}>
                <Flex
                    rounded={'lg'}
                    overflow={'hidden'}
                    marginEnd={4}
                    alignItems={'center'}>

                    <Image
                        src={order.img}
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
                            {order.title}
                        </Text>
                        {order.options &&
                            <Text fontSize={'xs'} textColor={'text.secondary'} maxWidth={'xs'}>
                                {describeSelection(order.options)}
                            </Text>}

                        <Text
                            fontWeight={'medium'}
                            fontSize={'sm'}
                            textAlign={'start'}
                            textColor={'text.primary'}>
                            {peso(order.price)}
                        </Text>
                    </VStack>
                </Flex>

                <VStack
                    justifyContent={'center'}
                    display={{base: 'none', lg: 'flex'}}>

                    <Circle size={'32px'} borderWidth={1} borderColor={'border.strong'}>
                        <CircleIcon weight={'fill'} color={order.color?.value} size={32} />
                    </Circle>

                    <Text textTransform={'capitalize'}>
                        {order.color?.name}
                    </Text>

                </VStack>

                <Text
                    textAlign={'end'}
                    fontWeight={'normal'}
                    fontSize={'xl'}
                    display={{base: 'none', lg: 'flex'}}>
                    {`x${order.quantity}`}
                </Text>
            </Flex>

            <Flex
                w={'full'}
                justifyContent={'space-between'}
                alignItems={'center'}
                mt={3}
                display={{base: 'flex', lg: 'none'}}>
                <VStack
                    justifyContent={'center'}
                    alignItems={'start'}>

                    <Circle size={'28px'} borderWidth={1} borderColor={'border.strong'}>
                        <CircleIcon weight={'fill'} color={order.color?.value} size={24} />
                    </Circle>

                    <Text textTransform={'capitalize'} fontSize={'sm'}>
                        {order.color?.name}
                    </Text>

                </VStack>

                <Text
                    textAlign={'end'}
                    fontWeight={'normal'}
                    fontSize={'lg'}>
                    {`x${order.quantity}`}
                </Text>
            </Flex>

            <Button
                variant={'ghost'}
                fontWeight={'semibold'}
                textTransform={'none'}
                color={'accent.text'}
                p={0}
                onClick={() => {
                    localStorage.setItem('PRODUCT_REF', order.pid)
                    router.push(`/${order.category}/${order.pid}`)
                }}>
                View Product
            </Button>
        </Flex>
    )
}

// "Cancel order" with a short confirmation: allowed only before we start making it.
const CancelOrder = ({ order, onCancel }) => {
    const [open, setOpen] = useState(false)
    const [reason, setReason] = useState(CANCEL_REASONS[0])
    const [details, setDetails] = useState('')
    const [busy, setBusy] = useState(false)
    const keepRef = useRef()

    const confirm = async () => {
        setBusy(true)
        const ok = await onCancel(order.orderId, reason, details.trim())
        setBusy(false)
        if (ok) setOpen(false)
    }

    return (
        <>
            <Button size={'sm'} variant={'outline'} colorScheme={'red'} textTransform={'none'} onClick={() => setOpen(true)}>
                Cancel order
            </Button>
            <Text fontSize={'xs'} color={'text.muted'} maxWidth={'240px'}>
                You can cancel until we start making your order.
            </Text>
            <AlertDialog isOpen={open} leastDestructiveRef={keepRef} onClose={() => !busy && setOpen(false)}>
                <AlertDialogOverlay>
                    <AlertDialogContent marginX={4}>
                        <AlertDialogHeader fontSize={'md'}>Cancel order {order.ref}?</AlertDialogHeader>
                        <AlertDialogBody>
                            <Text fontSize={'sm'} color={'text.secondary'} marginBottom={4}>
                                We won’t make or deliver this order. This can’t be undone; to order again, add the items to your cart.
                            </Text>
                            <FormControl as={'fieldset'}>
                                <FormLabel as={'legend'} fontSize={'sm'}>Why are you cancelling?</FormLabel>
                                <RadioGroup value={reason} onChange={setReason}>
                                    <Stack spacing={2}>
                                        {CANCEL_REASONS.map(r => <Radio key={r} value={r} size={'sm'}>{r}</Radio>)}
                                    </Stack>
                                </RadioGroup>
                            </FormControl>
                            <FormControl marginTop={4}>
                                <FormLabel fontSize={'sm'}>Anything else? (optional)</FormLabel>
                                <Textarea size={'sm'} rows={2} maxLength={500} value={details} onChange={e => setDetails(e.target.value)}
                                    placeholder={reason === CANCEL_REASONS[2] ? 'Tell us what you’d like instead and we’ll help you reorder.' : ''} />
                            </FormControl>
                        </AlertDialogBody>
                        <AlertDialogFooter gap={2}>
                            <Button ref={keepRef} variant={'ghost'} textTransform={'none'} isDisabled={busy} onClick={() => setOpen(false)}>
                                Keep my order
                            </Button>
                            <Button colorScheme={'red'} textTransform={'none'} isLoading={busy} onClick={confirm}>
                                Cancel order
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </>
    )
}

const OrderLayout = ({ order, onCancel }) => {
    return (
        <Stack
            direction={{ base: 'column-reverse', lg: 'row' }}
            boxShadow={'sm'}
            rounded={'md'}
            width={'full'}
            borderWidth={1}
            spacing={0}
            my={8}>
            <Stack
                direction={'column'}
                spacing={8}
                bgColor={'bg.subtle'}
                padding={{base: 6, lg: 8}}>
                <InfoText
                    subtitle={'Order reference'}
                    info={order.ref || `#${order.pid}`}
                    color={'text.primary'}
                />
                <InfoText
                    subtitle={'Date'}
                    info={`${new Date(order.date).toDateString().replace(' ', ', ')}`}
                    color={'text.primary'}
                />
                <InfoText
                    subtitle={'Total Amount'}
                    info={peso(order.totalPrice)}
                    color={'text.primary'}
                />
                <Box minWidth={{ lg: '260px' }}>
                    <OrderTimeline status={order.status} events={order.events} compact />
                </Box>
                {CUSTOMER_CANCELLABLE.includes(order.status) &&
                    <VStack alignItems={'start'} spacing={1}>
                        <CancelOrder order={order} onCancel={onCancel} />
                    </VStack>}
            </Stack>
            <Stack
                width={'full'}
                direction={'column'}>
                {
                    order.items.map((item, i) => (
                        <Box key={item.pid}>
                            <OrderItem order={item} />
                            {
                                i !== order.items.length - 1 &&
                                <Divider orientation={'horizontal'} bgColor={'bg.muted'}
                                    h={'1px'} />
                            }
                        </Box>
                    ))
                }
            </Stack>
        </Stack>
    )
}

const LoadingSkeleton = () => {
    return (
        <Flex
            marginTop={8}
            width={'100%'}>
            <Stack
                direction={{base: 'column-reverse', lg: 'row'}}
                width={'full'}
                alignItems={'center'}>
                <Skeleton
                    width={{base: 'full', lg: '250px'}}
                    height={'250px'}
                    bgColor={'bg.subtle'} />
                <Stack
                    direction={'column'}
                    spacing={6}
                    w={'full'}>
                    <Skeleton
                        width={{base: '100%', lg: '1000px'}}
                        height={{base: '150px', lg: '40px'}}
                    />

                    <Skeleton
                        width={{base: '100%', lg: '1000px'}}
                        height={{base: '150px', lg: '40px'}}
                    />

                    <Skeleton
                        width={{base: '100%', lg: '1000px'}}
                        height={{base: '150px', lg: '40px'}}
                    />

                    <Skeleton
                        width={{base: '100%', lg: '1000px'}}
                        height={{base: '150px', lg: '40px'}}
                    />
                </Stack>
            </Stack>
        </Flex>
    )
}

const Orders = ({ getOrders, cancel }) => {

    const router = useRouter()
    const { isLoading, isFetching, isLoaded, error, data }
        = useSelector((state) => state.order)
    const signedIn = useRequireLogin()

    useEffect(() => {
        if (signedIn) getOrders()
    }, [signedIn, getOrders])

    if (!signedIn) return null // wait until we know who is signed in

    if (error && !isFetching)
        return (
            <VStack
                width={'full'}
                height={'60vh'}
                justifyContent={'center'}
                alignItems={'center'}
                spacing={3}
                paddingX={6}
                textAlign={'center'}>
                <Meta title={'Orders | Ka Elton Furniture'} />
                <Text fontWeight={'medium'} fontSize={'md'} textColor={'text.primary'}>
                    We couldn&apos;t load your orders.
                </Text>
                <Text fontSize={'sm'} textColor={'text.secondary'}>
                    Check your connection and try again.
                </Text>
                <Button variant={'solid'} marginTop={4} onClick={() => getOrders()}>
                    Try again
                </Button>
            </VStack>
        )

    if (isLoaded && data?.length === 0)
        return (
            <VStack
                width={'full'}
                height={'60vh'}
                justifyContent={'center'}
                alignItems={'center'}
                flexDirection={'column'}>
                <Meta title={'Orders | Ka Elton Furniture'} />
                <Circle
                    bgColor={'bg.illustration'}
                    size={'140px'}>
                    <Image
                        src={emptyOrder}
                        alt={'Empty order'}
                        width={100}
                    />
                </Circle>
                <Text
                    fontWeight={'medium'}
                    fontSize={'md'}
                    textColor={'text.primary'}>
                    You have made no orders yet!
                </Text>
                <Text
                    fontWeight={'normal'}
                    fontSize={'sm'}
                    textColor={'text.primary'}>
                    Discover our best offers by exploring our categories
                </Text>
                <Button
                    variant={'solid'}
                    marginTop={10}
                    onClick={() => router.push('/')}>
                    Continue shopping
                </Button>
            </VStack>
        )

    return (
        <>
            {
                <Flex
                    as={'section'}
                    paddingX={{base: 6, lg: 12}}
                    paddingY={8}
                    flexDirection={'column'}
                    justifyContent={'center'}
                    alignItems={'start'}
                    width={'full'}>
                    <Meta title={'Orders | Ka Elton Furniture'} />
                    <ToastContainer />
                    <Text
                        fontWeight={'bold'}
                        fontSize={{base: 'xl', lg: '2xl'}}
                        textColor={'text.primary'}>
                        Order Details
                    </Text>
                    <Text
                        fontWeight={'semibold'}
                        fontSize={'sm'}
                        textColor={'text.muted'}>
                        Check the status of recent and old orders & discover more products
                    </Text>

                    <Box
                        width={'full'}>
                        {
                            isLoading || !Array.isArray(data) ? <LoadingSkeleton /> :

                                data.map((order) =>
                                    <OrderLayout
                                        key={order.pid}
                                        order={order}
                                        onCancel={cancel}
                                    />
                                )
                        }
                    </Box>
                </Flex>
            }
        </>
    )
}

export const matchDispatchToProps = dispatch => {
    return {
        getOrders: () => dispatch(retrieveOrders()),
        cancel: (orderId, reason, details) => dispatch(cancelOrder(orderId, reason, details))
    }
}
export default connect(null, matchDispatchToProps)(Orders)