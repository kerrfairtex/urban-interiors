import { Box, Flex, Grid, HStack, Icon, IconButton, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link'
import { At, Clock, FacebookLogo, InstagramLogo, MapPinLine, Phone, TiktokLogo } from 'phosphor-react';

import { useSelector } from 'react-redux';
import { contactLinks, useContent } from '../../utils/content';

// Footer link: light text on the umber band, palm green with an underline on hover.
const FooterLink = ({ href, children }) => (
    <Text
        as={Link}
        href={href}
        fontSize={'sm'}
        color={'text.onInverse'}
        paddingY={0.5}
        _hover={{ color: 'accent.onInverse', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
        {children}
    </Text>
)

const ColumnTitle = ({ children }) => (
    <Text as={'h2'} fontFamily={'heading'} fontWeight={600} fontSize={'lg'} color={'text.onInverse'} marginBottom={2}>
        {children}
    </Text>
)

const ContactRow = ({ icon, children, alignItems = 'center' }) => (
    <HStack alignItems={alignItems} spacing={2.5}>
        <Icon as={icon} color={'text.onInverseMuted'} boxSize={5} weight={'bold'} flexShrink={0} aria-hidden />
        {children}
    </HStack>
)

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
        <Box
            bgColor={'bg.inverse'}
            color={'text.onInverse'}
            paddingX={{ base: 5, md: 8, lg: 12 }}
            paddingTop={{ base: 10, lg: 14 }}
            paddingBottom={6}>

            <Grid
                gridTemplateColumns={{ base: '1fr', md: 'repeat(2, minmax(0, 1fr))', lg: 'minmax(0, 2fr) repeat(3, minmax(0, 1fr))' }}
                columnGap={{ base: 8, lg: 12 }}
                rowGap={10}>
                <Box>
                    <Text fontFamily={'heading'} fontWeight={700} fontSize={{ base: '2xl', lg: '3xl' }} lineHeight={1.1} letterSpacing={'-0.01em'}>
                        Ka Elton Furniture
                    </Text>
                    <Text fontSize={'sm'} lineHeight={1.7} color={'text.onInverseMuted'} maxWidth={'42ch'} marginTop={4}>
                        {content.footer.blurb}
                    </Text>
                </Box>

                <VStack as={'nav'} aria-label={'Company'} alignItems={'start'} spacing={1}>
                    <ColumnTitle>Company</ColumnTitle>
                    <FooterLink href={'/'}>Home</FooterLink>
                    <FooterLink href={'/about'}>About us</FooterLink>
                    <FooterLink href={'/gallery'}>Gallery</FooterLink>
                    <FooterLink href={'/bulk-orders'}>Bulk orders</FooterLink>
                    <FooterLink href={'/contact'}>Contact us</FooterLink>
                    <FooterLink href={'/terms'}>Terms and conditions</FooterLink>
                    <FooterLink href={'/privacy'}>Privacy policy</FooterLink>
                </VStack>

                <VStack as={'nav'} aria-label={'My account'} alignItems={'start'} spacing={1}>
                    <ColumnTitle>My account</ColumnTitle>
                    {auth.isEmpty && <FooterLink href={'/login'}>Log in</FooterLink>}
                    <FooterLink href={'/cart'}>Cart</FooterLink>
                    <FooterLink href={'/wishlist'}>Wishlist</FooterLink>
                    <FooterLink href={'/orders'}>Orders</FooterLink>
                </VStack>

                <VStack alignItems={'start'} spacing={2.5}>
                    <ColumnTitle>Visit or call</ColumnTitle>
                    <ContactRow icon={MapPinLine}>
                        <Text as={'address'} fontStyle={'normal'} fontSize={'sm'}>{biz.address}</Text>
                    </ContactRow>
                    <ContactRow icon={Phone}>
                        <Text as={'a'} href={biz.tel} fontSize={'sm'} _hover={{ color: 'accent.onInverse' }}>{biz.phone}</Text>
                    </ContactRow>
                    {biz.email &&
                        <ContactRow icon={At}>
                            <Text as={'a'} href={`mailto:${biz.email}`} fontSize={'sm'} _hover={{ color: 'accent.onInverse' }}>{biz.email}</Text>
                        </ContactRow>}
                    {biz.hours &&
                        <ContactRow icon={Clock} alignItems={'start'}>
                            <Text fontSize={'sm'} whiteSpace={'pre-line'}>{biz.hours}</Text>
                        </ContactRow>}
                    {socials.length > 0 &&
                        <HStack spacing={2} paddingTop={1}>
                            {socials.map(([url, icon, name]) => (
                                <IconButton key={name} as={'a'} href={url} target={'_blank'} rel={'noreferrer'} aria-label={`Ka Elton Furniture on ${name}`}
                                    icon={<Icon as={icon} boxSize={5} weight={'fill'} />} color={'text.onInverse'} bgColor={'whiteAlpha.100'}
                                    variant={'ghost'} rounded={'md'} _hover={{ color: 'accent.onInverse', bgColor: 'whiteAlpha.200' }} />
                            ))}
                        </HStack>}
                </VStack>
            </Grid>

            <Flex
                marginTop={{ base: 10, lg: 14 }}
                paddingTop={5}
                borderTopWidth={'1px'}
                borderColor={'whiteAlpha.200'}
                justifyContent={'space-between'}
                flexWrap={'wrap'}
                gap={2}
                fontSize={'xs'}
                color={'text.onInverseMuted'}>
                <Text>&copy; {new Date().getFullYear()} Ka Elton Furniture</Text>
                <Text>Made by hand in Ronda, Cebu</Text>
            </Flex>
        </Box>
    )
}

export default Footer
