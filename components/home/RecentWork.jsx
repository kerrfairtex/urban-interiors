// Home page "Recent work" strip: the newest photos added in admin → Gallery.
// A single row that scrolls sideways (swipe on phones), ending in a link to the full gallery.
import { Box, Flex, Text } from '@chakra-ui/react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'phosphor-react'

const RecentWork = ({ photos = [] }) => {
    if (!photos.length) return null

    return (
        <Box as={'section'} aria-labelledby={'recent-work'} paddingY={{ base: 10, lg: 16 }} borderTopWidth={'1px'} borderBottomWidth={'1px'} borderColor={'border.default'} bg={'bg.subtle'}>
            <Flex paddingX={{ base: 5, md: 8, lg: 12 }} justifyContent={'space-between'} alignItems={'end'} gap={4}>
                <Box>
                    <Text id={'recent-work'} as={'h2'} fontSize={{ base: '2xl', lg: '4xl' }} color={'text.primary'}>
                        Recent work
                    </Text>
                    <Text fontSize={{ base: 'sm', md: 'md' }} color={'text.body'} marginTop={1}>
                        Fresh from our workshop in Ronda, Cebu
                    </Text>
                </Box>
                <Link href={'/gallery'}>
                    <Flex as={'span'} alignItems={'center'} gap={1} fontSize={'sm'} fontWeight={'semibold'} color={'accent.text'} whiteSpace={'nowrap'}>
                        See all <ArrowRight size={16} weight={'bold'} />
                    </Flex>
                </Link>
            </Flex>

            <Flex as={'ul'} listStyleType={'none'} gap={{ base: 3, lg: 5 }} marginTop={6} paddingX={{ base: 5, md: 8, lg: 12 }}
                overflowX={'auto'} scrollSnapType={'x mandatory'} scrollPaddingX={{ base: 5, md: 8, lg: 12 }} paddingBottom={3}
                sx={{ scrollbarWidth: 'thin' }}>
                {photos.map((p, i) => (
                    <Box as={'li'} key={p.id} flexShrink={0} width={{ base: '70vw', sm: '45vw', md: '30vw', lg: '22vw' }} maxWidth={'340px'}
                        scrollSnapAlign={'start'}>
                        <Link href={'/gallery'} aria-label={p.caption ? `${p.caption} – open the gallery` : 'Open the gallery'}>
                            <Box position={'relative'} rounded={'sm'} overflow={'hidden'} bg={'bg.muted'} sx={{ aspectRatio: '4 / 5' }}>
                                <Image src={p.url} alt={p.caption || 'Furniture made in the Ka Elton workshop'} fill
                                    sizes={'(min-width: 62em) 22vw, (min-width: 48em) 30vw, (min-width: 30em) 45vw, 70vw'}
                                    loading={i < 2 ? 'eager' : 'lazy'}
                                    style={{ objectFit: 'cover' }} />
                                {p.caption &&
                                    <Text position={'absolute'} insetX={0} bottom={0} paddingX={3} paddingTop={8} paddingBottom={3}
                                        fontSize={'sm'} fontWeight={'medium'} color={'white'} noOfLines={2}
                                        bgGradient={'linear(to-t, blackAlpha.700, transparent)'}>
                                        {p.caption}
                                    </Text>}
                            </Box>
                        </Link>
                    </Box>
                ))}
                <Box as={'li'} flexShrink={0} width={{ base: '40vw', md: '16vw' }} maxWidth={'220px'} scrollSnapAlign={'start'}>
                    <Link href={'/gallery'}>
                        <Flex height={'full'} rounded={'sm'} borderWidth={1} borderStyle={'dashed'} borderColor={'border.strong'}
                            flexDirection={'column'} alignItems={'center'} justifyContent={'center'} gap={2} padding={4}
                            color={'accent.text'} fontWeight={'semibold'} fontSize={'sm'} textAlign={'center'}
                            _hover={{ bg: 'accent.subtle' }}>
                            <ArrowRight size={24} weight={'bold'} />
                            See the full gallery
                        </Flex>
                    </Link>
                </Box>
            </Flex>
        </Box>
    )
}

export default RecentWork
