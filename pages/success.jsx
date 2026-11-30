import { Button, Stack, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import Confetti from 'react-confetti'
import { useSelector } from 'react-redux'
import Meta from '../components/meta/Meta'
import { normalizeOrderRef } from '../utils/orderTracking'

import success from '../public/success.png'

const SuccessPage = () => {

    const router = useRouter()
    const hasNotAuth = useSelector((state) => state.session.auth.isEmpty)
    const ref = typeof router.query.ref === 'string' ? normalizeOrderRef(router.query.ref) : ''

    useEffect(() => {
        if (hasNotAuth) {
            router.replace('/signup')
            return
        }
    }, [hasNotAuth])

    if (hasNotAuth) return null // don't render any UI since auth state has not been verified

    return (
        <VStack
            alignItems={'center'}
            justifyContent={'center'}
            as={'section'}
            paddingX={12}
            paddingY={8}
            flexDirection={'column'}>

            <Meta title={'Thank you | Fobath Woodwork'} />

            <Confetti />

            <Image
                src={success} />

            <Text
                fontSize={'4xl'}
                fontWeight={'extrabold'}
                textAlign={'center'}
                textColor={'black'}>
                Thank you for patronizing us!
            </Text>

            <Text
                textColor={'black'}
                fontWeight={'normal'}
                fontSize={'md'}
                maxW={'sm'}
                textAlign={'center'}>
                We have successfully received your order and
                we&apos;ll start processing your purchase right away.
            </Text>

            {ref &&
                <VStack
                    spacing={1}
                    borderWidth={1}
                    borderColor={'gray.200'}
                    rounded={'md'}
                    paddingX={8}
                    paddingY={4}
                    marginY={4}>
                    <Text fontSize={'xs'} color={'gray.500'} fontWeight={'medium'}>Your order reference</Text>
                    <Text fontSize={'2xl'} fontWeight={'bold'} letterSpacing={'wider'}>{ref}</Text>
                    <Text fontSize={'xs'} color={'gray.600'} maxW={'xs'} textAlign={'center'}>
                        Keep this to track your order anytime, with the email or phone number you used.
                    </Text>
                </VStack>}

            <Stack
                direction={'row'}
                flexWrap={'wrap'}
                justifyContent={'center'}>
                <Button
                    variant={'ghost'}
                    borderWidth={1}
                    borderColor={'gray.300'}
                    paddingY={6}
                    textTransform={'none'}
                    fontSize={'sm'}
                    onClick={() => router.replace('/orders')}>
                    My Orders
                </Button>
                {ref &&
                    <Button
                        variant={'ghost'}
                        borderWidth={1}
                        borderColor={'gray.300'}
                        paddingY={6}
                        textTransform={'none'}
                        fontSize={'sm'}
                        onClick={() => router.push(`/track-order?ref=${encodeURIComponent(ref)}`)}>
                        Track order
                    </Button>}
                <Button
                    variant={'solid'}
                    paddingY={6}
                    textTransform={'none'}
                    fontSize={'sm'}
                    onClick={() => router.replace('/')}>
                    Continue shopping
                </Button>
            </Stack>

        </VStack>
    )
}

export default SuccessPage