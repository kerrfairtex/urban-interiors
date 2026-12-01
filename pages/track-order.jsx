import { Box, Button, Divider, Flex, FormControl, FormHelperText, FormLabel, Input, Stack, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Meta from '../components/meta/Meta'
import OrderTimeline from '../components/order/OrderTimeline'
import { api } from '../utils/api'
import { formatDate, normalizeOrderRef } from '../utils/orderTracking'
import { describeSelection } from '../utils/productOptions'

const peso = (n) => `₱${new Intl.NumberFormat().format(n)}`

const TrackedOrder = ({ order }) => (
    <Stack
        direction={{ base: 'column', lg: 'row' }}
        spacing={0}
        borderWidth={1}
        rounded={'md'}
        boxShadow={'sm'}
        width={'full'}
        marginTop={8}>
        <VStack
            alignItems={'stretch'}
            spacing={5}
            padding={{ base: 6, lg: 8 }}
            bgColor={'bg.subtle'}
            minWidth={{ lg: '340px' }}>
            <Box>
                <Text fontSize={'xs'} color={'text.muted'} fontWeight={'medium'}>Order reference</Text>
                <Text fontWeight={'bold'} fontSize={'lg'} letterSpacing={'wide'}>{order.ref}</Text>
                <Text fontSize={'xs'} color={'text.secondary'}>
                    Placed {formatDate(order.date)}{order.city ? ` · Delivery to ${order.city}` : ''}
                </Text>
            </Box>
            <OrderTimeline status={order.status} events={order.events} />
        </VStack>

        <VStack alignItems={'stretch'} spacing={0} flex={1} divider={<Divider />}>
            {order.items.map(item => (
                <Flex key={item.pid} gap={4} padding={{ base: 6, lg: 8 }} alignItems={'center'}>
                    {item.img &&
                        <Box rounded={'lg'} overflow={'hidden'} flexShrink={0}>
                            <Image src={item.img} alt={''} width={64} height={64} style={{ objectFit: 'cover' }} />
                        </Box>}
                    <Box flex={1}>
                        <Link href={`/${item.category}/${item.pid}`}>
                            <Text fontSize={'sm'} fontWeight={'medium'} _hover={{ color: 'gold.500' }}>{item.title}</Text>
                        </Link>
                        {item.options &&
                            <Text fontSize={'xs'} color={'text.secondary'}>{describeSelection(item.options)}</Text>}
                        <Text fontSize={'sm'} fontWeight={'medium'}>{peso(item.price)}</Text>
                    </Box>
                    <Text fontSize={'lg'}>x{item.quantity}</Text>
                </Flex>
            ))}
            <Flex justifyContent={'space-between'} padding={{ base: 6, lg: 8 }}>
                <Text fontWeight={'semibold'}>Total (incl. delivery)</Text>
                <Text fontWeight={'bold'}>{peso(order.totalPrice)}</Text>
            </Flex>
        </VStack>
    </Stack>
)

const TrackOrder = () => {
    const router = useRouter()
    const [ref, setRef] = useState('')
    const [contact, setContact] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [order, setOrder] = useState(null)

    // Links from the thank-you page and My Orders fill the reference in.
    useEffect(() => {
        if (router.isReady && router.query.ref) setRef(normalizeOrderRef(router.query.ref))
    }, [router.isReady, router.query.ref])

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setOrder(null)
        setLoading(true)
        try {
            const { order } = await api('/api/track-order', { method: 'POST', body: { ref, contact } })
            setOrder(order)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Flex
            as={'section'}
            paddingX={{ base: 6, lg: 12 }}
            paddingY={8}
            flexDirection={'column'}
            width={'full'}
            minHeight={'60vh'}>
            <Meta title={'Track your order | Ka Elton Furniture'} />
            <Text as={'h1'} fontWeight={'bold'} fontSize={{ base: 'xl', lg: '2xl'}}>Track your order</Text>
            <Text fontSize={'sm'} color={'text.secondary'} maxWidth={'xl'}>
                Enter the order reference from your confirmation and the email or phone number you used at checkout.
            </Text>

            <Stack
                as={'form'}
                onSubmit={submit}
                direction={{ base: 'column', md: 'row' }}
                alignItems={{ base: 'stretch', md: 'flex-end' }}
                spacing={4}
                marginTop={6}
                maxWidth={'3xl'}>
                <FormControl isRequired>
                    <FormLabel fontSize={'sm'}>Order reference</FormLabel>
                    <Input
                        name={'ref'}
                        placeholder={'KE-7F3K9QX2'}
                        value={ref}
                        onChange={e => setRef(e.target.value)}
                        autoComplete={'off'}
                        autoCapitalize={'characters'}
                        spellCheck={false} />
                </FormControl>
                <FormControl isRequired>
                    <FormLabel fontSize={'sm'}>Email or phone number</FormLabel>
                    <Input
                        name={'contact'}
                        placeholder={'you@example.com or 0917…'}
                        value={contact}
                        onChange={e => setContact(e.target.value)}
                        autoComplete={'email'} />
                </FormControl>
                <Button type={'submit'} isLoading={loading} loadingText={'Checking…'} paddingX={8} flexShrink={0}>
                    Track order
                </Button>
            </Stack>
            <FormControl maxWidth={'3xl'}>
                <FormHelperText fontSize={'xs'}>
                    Have an account? You can also see all your orders under <Link href={'/orders'}><Text as={'span'} color={'gold.500'}>My Orders</Text></Link>.
                </FormHelperText>
            </FormControl>

            <Box aria-live={'polite'}>
                {error && <Text color={'danger.text'} fontSize={'sm'} marginTop={4}>{error}</Text>}
                {order && <TrackedOrder order={order} />}
            </Box>
        </Flex>
    )
}

export default TrackOrder
