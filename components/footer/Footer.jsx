import { Divider, Flex, HStack, Icon, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link'
import { MapPinLine, Phone } from 'phosphor-react';

import { useSelector } from 'react-redux';
import { BUSINESS } from '../../utils/business';

const Footer = () => {
    const auth = useSelector(state => state.session.profile)

    return (
        <Flex
            py={8}
            bgColor={'gray.900'}
            flexDir={'column'}>

            <Flex
                flexDirection={{ base: 'column', lg: 'row' }}
                justifyContent={'space-between'}
                alignItems={{ base: 'center', lg: 'start' }}
                w={'full'}
                px={12}>
                <Flex
                    flexDirection={'column'}
                    justifyContent={'space-between'}
                    alignItems={{base: 'center', lg: 'start'}}
                    flexGrow={1}>
                    <Text
                        fontWeight={'black'}
                        fontSize={{base: 'xl', lg: '3xl'}}
                        textColor={'white'}
                        textTransform={'capitalize'}>
                        Ka Elton Furniture
                    </Text>

                    <Text
                        fontWeight={'light'}
                        fontSize={'sm'}
                        textColor={'white'}
                        maxWidth={'md'}
                        mt={5}
                        textAlign={{base: 'center', lg: 'start'}}>
                        Ka Elton Furniture specializes in creating high-quality, handcrafted household furniture.
                        We also offer assembly services for IKEA products, ensuring that customers can enjoy their new furniture quickly and easily.
                    </Text>

                </Flex>

                <VStack
                    alignItems={{ base: 'center', lg: 'start' }}
                    mt={{base: 8, lg: 0}}>
                    <Text
                        color={'white'}
                        fontWeight={'semibold'}
                        fontSize={'xl'}>
                        Company
                    </Text>

                    <Link href={'/'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Home
                        </Text>

                    </Link>
                    <Link href={'/about'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            About Us
                        </Text>
                    </Link>
                    <Link href={'/gallery'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Gallery
                        </Text>
                    </Link>
                    <Link href={'/bulk-orders'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Bulk orders
                        </Text>
                    </Link>
                    <Link href={'/contact'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Contact Us
                        </Text>
                    </Link>
                    <Link href={'/'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Terms and Conditions
                        </Text>
                    </Link>
                </VStack>

                <VStack
                    alignItems={{ base: 'center', lg: 'start' }}
                    ml={{base: 0, lg: 20}}
                    mt={{base: 8, lg: 0}}>
                    <Text
                        color={'white'}
                        fontWeight={'semibold'}
                        fontSize={'xl'}>
                        My Account
                    </Text>

                    {auth.isEmpty &&
                        <Link href={'/login'}>
                            <Text
                                color={'white'}
                                fontWeight={'normal'}
                                fontSize={'sm'}
                                transition={'all 0.4s ease 0s'}
                                _hover={{
                                    color: 'gold.500',
                                    transition: 'all .4s',
                                    transform: 'translateX(6px)',
                                    transitionProperty: ''
                                }}>
                                Login
                            </Text>

                        </Link>
                    }
                    <Link href={'/cart'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Cart
                        </Text>
                    </Link>
                    <Link href={'/wishlist'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Wishlist
                        </Text>
                    </Link>
                    <Link href={'/orders'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Orders
                        </Text>
                    </Link>
                    <Link href={'/track-order'}>
                        <Text
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            transition={'all 0.4s ease 0s'}
                            _hover={{
                                color: 'gold.500',
                                transition: 'all .4s',
                                transform: 'translateX(6px)'
                            }}>
                            Track order
                        </Text>
                    </Link>
                </VStack>

                <VStack
                    alignItems={{base: 'center', lg: 'start'}}
                    ml={{base: 0, lg: 20}}
                    mt={{base: 8, lg: 0}}>
                    <Text
                        color={'white'}
                        fontWeight={'semibold'}
                        fontSize={'xl'}>
                        Contact Us
                    </Text>

                    <HStack>
                        <Icon
                            as={MapPinLine}
                            color={'white'}
                            boxSize={5}
                            weight={'duotone'}
                        />
                        <Text
                            as={'address'}
                            fontStyle={'normal'}
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}>
                            {BUSINESS.address.line}
                        </Text>
                    </HStack>
                    <HStack>
                        <Icon
                            as={Phone}
                            color={'white'}
                            boxSize={5}
                            weight={'duotone'}
                        />
                        <Text
                            as={'a'}
                            href={`tel:${BUSINESS.phone}`}
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            _hover={{ color: 'gold.500' }}>
                            {BUSINESS.phoneDisplay}
                        </Text>
                    </HStack>
                </VStack>
            </Flex>

            <Divider mt={8} mb={4} orientation={'horizontal'} bgColor={'whiteAlpha.500'} />

            <Text
                color={'white'}
                fontWeight={'light'}
                textAlign={'center'}
                fontSize={'sm'}>
                Copyright &copy; 2023, All Rights Reserved
            </Text>

        </Flex>
    )
}

export default Footer
