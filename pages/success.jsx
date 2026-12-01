import { Button, Stack, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import Confetti from 'react-confetti'
import { useSelector } from 'react-redux'
import Meta from '../components/meta/Meta'
import { normalizeOrderRef } from '../utils/orderTracking'

import success from '../public/success.png'
import { useRequireLogin } from '../utils/useRequireLogin'

const SuccessPage = () => {

    const router = useRouter()
    const signedIn = useRequireLogin()
    const ref = typeof router.query.ref === 'string' ? normalizeOrderRef(router.query.ref) : ''

    if (!signedIn) return null // wait until we know who is signed in

    return (
        <VStack
            alignItems={'center'}
            justifyContent={'center'}
            as={'section'}
            paddingX={12}
            paddingY={8}
            flexDirection={'column'}>

            <Meta title={'Thank you | Ka Elton Furniture'} />

            <Confetti />

            <Image
                src={success} />

            <Text
                fontSize={'4xl'}
                fontWeight={'extrabold'}
                textAlign={'center'}
                textColor={'text.primary'}>
                Thank you for patronizing us!
            </Text>

            <Text
                textColor={'text.primary'}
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
                    borderColor={'border.default'}
                    rounded={'md'}
                    paddingX={8}
                    paddingY={4}
                    marginY={4}>
                    <Text fontSize={'xs'} color={'text.muted'} fontWeight={'medium'}>Your order reference</Text>
                    <Text fontSize={'2xl'} fontWeight={'bold'} letterSpacing={'wider'}>{ref}</Text>
                    <Text fontSize={'xs'} color={'text.secondary'} maxW={'xs'} textAlign={'center'}>
                        Keep this to track your order anytime, with the email or phone number you used.
                    </Text>
                    <Text fontSize={'xs'} color={'text.secondary'} maxW={'xs'} textAlign={'center'}>
                        Changed your mind? You can cancel it in My Orders until we start making it.
                    </Text>
                </VStack>}

            <Stack
                direction={'row'}
                flexWrap={'wrap'}
                justifyContent={'center'}>
                <Button
                    variant={'ghost'}
                    borderWidth={1}
                    borderColor={'border.strong'}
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
                        borderColor={'border.strong'}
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