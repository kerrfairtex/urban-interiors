import { Divider, Flex, HStack, Icon, IconButton, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link'
import { At, Clock, FacebookLogo, InstagramLogo, MapPinLine, Phone, TiktokLogo } from 'phosphor-react';

import { useSelector } from 'react-redux';
import { contactLinks, useContent } from '../../utils/content';

const Footer = () => {
    const auth = useSelector(state => state.session.profile)
    const content = useContent()
    const biz = contactLinks(content)
    const socials = [
        [biz.facebookUrl, FacebookLogo, 'Facebook'],
        [biz.instagramUrl, InstagramLogo, 'Instagram'],
        [biz.tiktokUrl, TiktokLogo, 'TikTok']
    ].filter(([url]) => url)

    return (
        <Flex
            py={8}
            bgColor={'bg.inverse'}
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
                        fontFamily={'heading'}
                        fontWeight={'semibold'}
                        fontSize={{base: 'xl', lg: '3xl'}}
                        letterSpacing={'wide'}
                        textColor={'white'}>
                        Ka Elton Furniture
                    </Text>

                    <Text
                        fontWeight={'light'}
                        fontSize={'sm'}
                        textColor={'white'}
                        maxWidth={'md'}
                        mt={5}
                        textAlign={{base: 'center', lg: 'start'}}>
                        {content.footer.blurb}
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
                    <Link href={'/terms'}>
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
                    <Link href={'/privacy'}>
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
                            Privacy Policy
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
                            {biz.address}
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
                            href={biz.tel}
                            color={'white'}
                            fontWeight={'normal'}
                            fontSize={'sm'}
                            _hover={{ color: 'gold.500' }}>
                            {biz.phone}
                        </Text>
                    </HStack>
                    {biz.email &&
                        <HStack>
                            <Icon as={At} color={'white'} boxSize={5} weight={'duotone'} />
                            <Text as={'a'} href={`mailto:${biz.email}`} color={'white'} fontSize={'sm'} _hover={{ color: 'gold.500' }}>
                                {biz.email}
                            </Text>
                        </HStack>}
                    {biz.hours &&
                        <HStack alignItems={'start'}>
                            <Icon as={Clock} color={'white'} boxSize={5} weight={'duotone'} />
                            <Text color={'white'} fontSize={'sm'} whiteSpace={'pre-line'}>{biz.hours}</Text>
                        </HStack>}
                    {socials.length > 0 &&
                        <HStack spacing={3} paddingTop={1}>
                            {socials.map(([url, icon, name]) => (
                                <IconButton key={name} as={'a'} href={url} target={'_blank'} rel={'noreferrer'} aria-label={`Ka Elton Furniture on ${name}`}
                                    icon={<Icon as={icon} boxSize={6} weight={'fill'} />} color={'white'} bgColor={'whiteAlpha.200'}
                                    variant={'ghost'} _hover={{ color: 'gold.500' }} />
                            ))}
                        </HStack>}
                </VStack>
            </Flex>

            <Divider mt={8} mb={4} orientation={'horizontal'} bgColor={'whiteAlpha.500'} />

            <Text
                color={'white'}
                fontWeight={'light'}
                textAlign={'center'}
                fontSize={'sm'}>
                Copyright &copy; {new Date().getFullYear()} Ka Elton Furniture. All rights reserved.
            </Text>

        </Flex>
    )
}

export default Footer
