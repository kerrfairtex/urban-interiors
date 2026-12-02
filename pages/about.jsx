// /about: who Ka Elton Furniture is, how the furniture is made (with real workshop
// photos), how ordering works, and IKEA assembly.
import { Box, Button, Flex, Grid, Icon, SimpleGrid, Stack, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import Link from 'next/link'
import { PaintBrush, MapPinLine, Phone, Ruler, Truck, Tree, Wrench } from 'phosphor-react'

import Meta from '../components/meta/Meta'
import { contactLinks, useContent } from '../utils/content'
import { ORDER_STEPS } from '../utils/orderTracking'

import bedOutside from '../public/ka-elton/ka-elton-24.jpg'
import varnishBed from '../public/ka-elton/ka-elton-22.jpg'
import timber from '../public/ka-elton/ka-elton-14.jpg'
import planing from '../public/ka-elton/ka-elton-11.jpg'
import fittingDoor from '../public/ka-elton/ka-elton-05.jpg'
import sprayDoor from '../public/ka-elton/ka-elton-08.jpg'
import cabinet from '../public/ka-elton/ka-elton-21.jpg'
import { aboutPhoto } from '../utils/aboutPhotos'

// Original photos, imported so they get blur placeholders; chosen photos load by URL.
const BUILT_IN = {
    '/ka-elton/ka-elton-24.jpg': bedOutside, '/ka-elton/ka-elton-22.jpg': varnishBed, '/ka-elton/ka-elton-14.jpg': timber,
    '/ka-elton/ka-elton-11.jpg': planing, '/ka-elton/ka-elton-05.jpg': fittingDoor, '/ka-elton/ka-elton-08.jpg': sprayDoor,
    '/ka-elton/ka-elton-21.jpg': cabinet
}

const STEPS = [
    { slot: 'step1', title: 'Solid timber', text: 'We start from real wood, stacked and dried in our open-air workshop.' },
    { slot: 'step2', title: 'Cut and planed', text: 'Boards are cut and planed by hand and machine to the size of your piece.' },
    { slot: 'step3', title: 'Built and fitted', text: 'Our craftsmen join, fit and detail each piece, one at a time.' },
    { slot: 'step4', title: 'Finished', text: 'Stain and varnish go on last, for colour and a surface that lasts.' }
]

const POINTS = [
    { icon: Tree, title: 'Solid wood', text: 'Beds, doors, wardrobes, cabinets, shoe racks and tables built to be used every day.' },
    { icon: Ruler, title: 'Made your way', text: 'Many pieces come in more than one size, stain and finish. Need something different? Ask us.' },
    { icon: Truck, title: 'Delivered to you', text: 'We bring your furniture to your home, and you can follow your order online.' }
]

const SectionTitle = ({ eyebrow, children }) => (
    <Box>
        <Text color={'accent.text'} fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.2em'} textTransform={'uppercase'}>{eyebrow}</Text>
        <Text as={'h2'} color={'text.primary'} fontSize={{ base: '2xl', md: '3xl' }} fontWeight={'semibold'} letterSpacing={'-0.03em'} marginTop={2}>
            {children}
        </Text>
    </Box>
)

// One About page photo slot: the photo chosen in admin, or the original.
const Photo = ({ photos, slot, ratio = '4 / 5', sizes = '(min-width: 62em) 33vw, 100vw', priority }) => {
    const { url, alt } = aboutPhoto(photos, slot)
    const local = BUILT_IN[url]
    return (
        <Box position={'relative'} rounded={'xl'} overflow={'hidden'} bg={'bg.muted'} style={{ aspectRatio: ratio }}>
            <Image src={local || url} alt={alt} fill sizes={sizes} placeholder={local ? 'blur' : 'empty'} priority={priority} style={{ objectFit: 'cover' }} />
        </Box>
    )
}

const About = ({ aboutPhotos = {} }) => {
    const content = useContent()
    const biz = contactLinks(content)
    const about = content.about
    return (
    <Box as={'section'}>
        <Meta title={'About us | Ka Elton Furniture'}
            description={`Ka Elton Furniture makes handcrafted solid wood furniture in its own workshop in ${biz.address}, and assembles IKEA furniture.`} />

        <Grid templateColumns={{ base: '1fr', lg: '1.1fr 1fr' }} gap={{ base: 8, lg: 14 }} alignItems={'center'}
            paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 10, md: 16 }}>
            <Box>
                <Text color={'accent.text'} fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.2em'} textTransform={'uppercase'}>About us</Text>
                <Text as={'h1'} color={'text.primary'} fontSize={{ base: '3xl', md: '5xl' }} fontWeight={'semibold'} letterSpacing={'-0.04em'}
                    lineHeight={1.1} marginTop={2}>
                    {about.title}
                </Text>
                <Text color={'text.body'} fontSize={{ base: 'md', md: 'lg' }} marginTop={5} maxWidth={'xl'} whiteSpace={'pre-line'}>
                    {about.intro}
                </Text>
                {about.intro2 &&
                    <Text color={'text.secondary'} marginTop={3} maxWidth={'xl'} whiteSpace={'pre-line'}>
                        {about.intro2}
                    </Text>}
                <Flex gap={3} marginTop={8} flexWrap={'wrap'}>
                    <Link href={'/products'}><Button size={'lg'}>Shop furniture</Button></Link>
                    <Link href={'/gallery'}><Button size={'lg'} variant={'outline'} textTransform={'none'}>See our work</Button></Link>
                </Flex>
            </Box>
            <Grid templateColumns={'1fr 1fr'} gap={3}>
                <Photo photos={aboutPhotos} slot={'introLeft'} sizes={'(min-width: 62em) 22vw, 50vw'} priority />
                <Box marginTop={{ base: 8, md: 12 }}>
                    <Photo photos={aboutPhotos} slot={'introRight'} sizes={'(min-width: 62em) 22vw, 50vw'} priority />
                </Box>
            </Grid>
        </Grid>

        <Box bg={'bg.subtle'} paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 12, md: 16 }}>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 6, md: 10 }}>
                {POINTS.map(p => (
                    <Box key={p.title}>
                        <Flex boxSize={12} rounded={'full'} bg={'accent.subtle'} color={'accent.text'} alignItems={'center'} justifyContent={'center'}>
                            <Icon as={p.icon} boxSize={6} weight={'duotone'} />
                        </Flex>
                        <Text fontWeight={'semibold'} fontSize={'lg'} marginTop={4}>{p.title}</Text>
                        <Text color={'text.secondary'} fontSize={'sm'} marginTop={1}>{p.text}</Text>
                    </Box>
                ))}
            </SimpleGrid>
        </Box>

        <Box paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 12, md: 16 }}>
            <SectionTitle eyebrow={'In our workshop'}>How your furniture is made</SectionTitle>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={6} marginTop={8}>
                {STEPS.map((s, i) => (
                    <Box key={s.title}>
                        <Photo photos={aboutPhotos} slot={s.slot} ratio={'4 / 3'} sizes={'(min-width: 62em) 25vw, (min-width: 30em) 50vw, 100vw'} />
                        <Text fontSize={'xs'} color={'accent.text'} fontWeight={'bold'} marginTop={4}>STEP {i + 1}</Text>
                        <Text fontWeight={'semibold'} marginTop={1}>{s.title}</Text>
                        <Text color={'text.secondary'} fontSize={'sm'} marginTop={1}>{s.text}</Text>
                    </Box>
                ))}
            </SimpleGrid>
        </Box>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={{ base: 8, lg: 14 }} alignItems={'center'}
            bg={'bg.inverse'} color={'white'} paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 12, md: 16 }}>
            <Box>
                <Text color={'gold.300'} fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.2em'} textTransform={'uppercase'}>Ordering</Text>
                <Text as={'h2'} fontSize={{ base: '2xl', md: '3xl' }} fontWeight={'semibold'} letterSpacing={'-0.03em'} marginTop={2}>
                    From our workshop to your home
                </Text>
                <VStack alignItems={'stretch'} spacing={5} marginTop={8}>
                    {ORDER_STEPS.map((s, i) => (
                        <Flex key={s.status} gap={4}>
                            <Flex boxSize={8} rounded={'full'} borderWidth={1} borderColor={'gold.300'} color={'gold.300'}
                                alignItems={'center'} justifyContent={'center'} fontSize={'sm'} fontWeight={'bold'} flexShrink={0}>
                                {i + 1}
                            </Flex>
                            <Box>
                                <Text fontWeight={'semibold'}>{s.label}</Text>
                                <Text fontSize={'sm'} color={'whiteAlpha.800'}>{s.hint}</Text>
                            </Box>
                        </Flex>
                    ))}
                </VStack>
                <Text fontSize={'sm'} color={'whiteAlpha.800'} marginTop={6}>
                    Each order gets a reference number, and you can follow its progress in{' '}
                    <Link href={'/orders'}><Text as={'span'} color={'gold.300'} textDecoration={'underline'}>My Orders</Text></Link>.
                </Text>
            </Box>
            <Photo photos={aboutPhotos} slot={'delivery'} ratio={'4 / 3'} sizes={'(min-width: 62em) 45vw, 100vw'} />
        </Grid>

        <Box paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 12, md: 16 }}>
            <Stack direction={{ base: 'column', md: 'row' }} spacing={{ base: 8, md: 12 }}>
                <Box flex={1} borderWidth={1} rounded={'xl'} padding={{ base: 6, md: 8 }}>
                    <Icon as={Wrench} boxSize={8} color={'accent.text'} weight={'duotone'} />
                    <Text as={'h2'} fontWeight={'semibold'} fontSize={'xl'} marginTop={3}>IKEA assembly</Text>
                    <Text color={'text.secondary'} fontSize={'sm'} marginTop={2}>
                        Bought flat-pack furniture? We put it together for you. Send us the item names or a photo of
                        the boxes and we’ll give you a price.
                    </Text>
                    <Link href={'/contact'}><Button marginTop={5} variant={'outline'} textTransform={'none'}>Ask about assembly</Button></Link>
                </Box>
                <Box flex={1} borderWidth={1} rounded={'xl'} padding={{ base: 6, md: 8 }}>
                    <Icon as={PaintBrush} boxSize={8} color={'accent.text'} weight={'duotone'} />
                    <Text as={'h2'} fontWeight={'semibold'} fontSize={'xl'} marginTop={3}>Something custom</Text>
                    <Text color={'text.secondary'} fontSize={'sm'} marginTop={2}>
                        Need a different size, wood or finish, or a piece you don’t see in the shop? Tell us what you have in
                        mind. A photo or sketch helps.
                    </Text>
                    <Link href={'/contact'}><Button marginTop={5} variant={'outline'} textTransform={'none'}>Tell us your idea</Button></Link>
                    <Text fontSize={'sm'} color={'text.secondary'} marginTop={3}>
                        Furnishing a resort, office or building? <Link href={'/bulk-orders'}><u>Get a bulk quote</u></Link>.
                    </Text>
                </Box>
                <Box flex={1} borderWidth={1} rounded={'xl'} padding={{ base: 6, md: 8 }}>
                    <Icon as={MapPinLine} boxSize={8} color={'accent.text'} weight={'duotone'} />
                    <Text as={'h2'} fontWeight={'semibold'} fontSize={'xl'} marginTop={3}>Visit the workshop</Text>
                    <Text color={'text.secondary'} fontSize={'sm'} marginTop={2}>
                        {biz.address}. Call {biz.phone} or message us before you come.
                    </Text>
                    <Link href={'/contact'}><Button marginTop={5} variant={'outline'} textTransform={'none'} leftIcon={<Phone size={16} />}>Contact us</Button></Link>
                </Box>
            </Stack>
        </Box>
    </Box>
    )
}

// Built ahead of time and refreshed at most every minute (and right after admin edits).
export const getStaticProps = async () => {
    const { loadContent, getAboutPhotos } = await import('../lib/settings')
    let aboutPhotos = {}
    try {
        const { db } = await import('../lib/db')
        aboutPhotos = await getAboutPhotos(await db())
    } catch (e) {
        console.error('About photos load failed:', e.message)
    }
    return { props: { content: await loadContent(), aboutPhotos }, revalidate: 60 }
}

export default About
