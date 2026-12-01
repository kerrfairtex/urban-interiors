import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Box, Button, CloseButton, Flex, Text } from '@chakra-ui/react'
import { Truck } from 'phosphor-react'
import { deliveryPromo, useDelivery } from '../utils/delivery'

// Announces free delivery for a few seconds, using the admin's delivery settings.
// Shows nothing when every order pays the delivery fee.
const FreeDeliveryNotice = () => {
    const [isVisible, setIsVisible] = useState(false)
    const promo = deliveryPromo(useDelivery() || { fee: 1 })

    useEffect(() => {
        if (!promo) return
        setIsVisible(true)
        const timeout = window.setTimeout(() => setIsVisible(false), 9000)
        return () => window.clearTimeout(timeout)
    }, [!!promo])

    if (!isVisible || !promo) return null

    return (
        <Box
            role={'status'}
            aria-live={'polite'}
            position={'fixed'}
            right={{ base: 4, md: 6 }}
            bottom={{ base: 4, md: 6 }}
            zIndex={'toast'}
            w={{ base: 'calc(100vw - 2rem)', sm: '360px' }}
            bg={'bg.inverse'}
            color={'white'}
            borderRadius={'xl'}
            borderWidth={'1px'}
            borderColor={'whiteAlpha.300'}
            boxShadow={'2xl'}
            p={4}
        >
            <Flex align={'start'} gap={3}>
                <Flex
                    aria-hidden={'true'}
                    align={'center'}
                    justify={'center'}
                    flexShrink={0}
                    boxSize={11}
                    bg={'gold.500'}
                    color={'text.primary'}
                    borderRadius={'lg'}
                >
                    <Truck size={23} weight={'duotone'} />
                </Flex>
                <Box flex={1} pr={5}>
                    <Text fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.12em'} textTransform={'uppercase'} color={'gold.300'}>
                        KA ELTON FURNITURE
                    </Text>
                    <Text as={'h2'} fontSize={'lg'} fontWeight={'bold'} lineHeight={'short'} mt={1}>
                        {promo.title}
                    </Text>
                    <Text fontSize={'sm'} color={'whiteAlpha.800'} mt={1}>
                        {promo.text}
                    </Text>
                </Box>
                <CloseButton
                    aria-label={'Dismiss free delivery announcement'}
                    size={'sm'}
                    position={'absolute'}
                    top={3}
                    right={3}
                    color={'whiteAlpha.800'}
                    onClick={() => setIsVisible(false)}
                />
            </Flex>
            <Button
                as={Link}
                href={'/products'}
                size={'sm'}
                mt={4}
                bg={'gold.500'}
                color={'text.primary'}
                _hover={{ bg: 'gold.400' }}
                onClick={() => setIsVisible(false)}
            >
                Shop furniture
            </Button>
        </Box>
    )
}

export default FreeDeliveryNotice
