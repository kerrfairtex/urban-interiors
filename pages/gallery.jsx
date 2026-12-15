// /gallery: photos of furniture made in the Ka Elton workshop, managed in admin.
// Rendered on the server so search engines see the photos and captions.
import {
    Box, Button, Flex, HStack, IconButton, Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay, SimpleGrid, Text, Wrap, WrapItem
} from '@chakra-ui/react'
import Image from 'next/image'
import Link from 'next/link'
import { CaretLeft, CaretRight } from 'phosphor-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import Meta from '../components/meta/Meta'
import { WORKSHOP_LABEL } from '../utils/gallery'

const WORKSHOP = 'workshop'

const Gallery = ({ photos = [], categories = {} }) => {
    const [filter, setFilter] = useState('')
    const [open, setOpen] = useState(null) // index into `shown`

    // Filter buttons: the categories that have photos, in shop order, then the workshop.
    const filters = useMemo(() => {
        const used = new Set(photos.map(p => p.category || WORKSHOP))
        const list = Object.entries(categories).filter(([slug]) => used.has(slug)).map(([slug, c]) => ({ key: slug, label: c.title }))
        if (used.has(WORKSHOP)) list.push({ key: WORKSHOP, label: WORKSHOP_LABEL })
        return list
    }, [photos, categories])

    const shown = filter ? photos.filter(p => (p.category || WORKSHOP) === filter) : photos
    const current = open === null ? null : shown[open]
    const step = useCallback((d) => setOpen(i => (i + d + shown.length) % shown.length), [shown.length])

    useEffect(() => {
        if (open === null) return
        const onKey = (e) => {
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, step])

    const shopLink = current?.category && categories[current.category] && !categories[current.category].hidden
        ? { href: `/${current.category}`, label: `Shop ${categories[current.category].title}` } : null

    return (
        <Box as={'section'} minHeight={'70vh'} paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 10, md: 14 }}>
            <Meta title={'Gallery | Ka Elton Furniture'}
                description={'Photos of solid wood beds, doors, cabinets and shoe racks made in the Ka Elton Furniture workshop in Ronda, Cebu.'} />

            <Text as={'h1'} color={'text.primary'} fontSize={{ base: '3xl', md: '5xl' }} fontWeight={'semibold'} letterSpacing={'-0.015em'} marginTop={0}>
                Gallery
            </Text>
            <Text color={'text.secondary'} fontSize={{ base: 'sm', md: 'md' }} marginTop={3} maxWidth={'2xl'}>
                Pieces we have built and how they are made, from rough timber to the last coat of varnish.
                Like something you see? <Link href={'/contact'}><Text as={'span'} color={'accent.text'} textDecoration={'underline'}>Ask us about it</Text></Link>.
            </Text>

            {filters.length > 1 &&
                <Wrap spacing={2} marginTop={8} role={'group'} aria-label={'Show photos of'}>
                    {[{ key: '', label: 'All' }, ...filters].map(f => (
                        <WrapItem key={f.key}>
                            <Button size={'sm'} rounded={'full'} textTransform={'none'} fontWeight={'medium'}
                                variant={filter === f.key ? 'solid' : 'outline'} aria-pressed={filter === f.key}
                                onClick={() => { setFilter(f.key); setOpen(null) }}>
                                {f.label}
                            </Button>
                        </WrapItem>
                    ))}
                </Wrap>}

            {shown.length
                ? <SimpleGrid columns={{ base: 2, md: 3, xl: 4 }} spacing={{ base: 2, md: 4 }} marginTop={6}>
                    {shown.map((p, i) => (
                        <Box key={p.id} as={'button'} type={'button'} textAlign={'left'} role={'group'} onClick={() => setOpen(i)}
                            aria-label={p.caption ? `View photo: ${p.caption}` : 'View photo'}>
                            <Box position={'relative'} rounded={'lg'} overflow={'hidden'} bg={'bg.muted'} style={{ aspectRatio: '4 / 5' }}>
                                <Image src={p.url} alt={p.caption} fill sizes={'(min-width: 80em) 25vw, (min-width: 48em) 33vw, 50vw'}
                                    style={{ objectFit: 'cover', transition: 'transform .5s' }} className={'gallery-photo'} />
                            </Box>
                            {p.caption &&
                                <Text fontSize={'xs'} color={'text.secondary'} marginTop={2} noOfLines={2} _groupHover={{ color: 'text.primary' }}>
                                    {p.caption}
                                </Text>}
                        </Box>
                    ))}
                </SimpleGrid>
                : <Text marginTop={10} color={'text.secondary'}>New photos are on the way. Meanwhile, <Link href={'/products'}><u>browse the shop</u></Link>.</Text>}

            <style jsx global>{`
                button:hover .gallery-photo { transform: scale(1.04); }
                @media (prefers-reduced-motion: reduce) { button:hover .gallery-photo { transform: none; } }
            `}</style>

            <Modal isOpen={!!current} onClose={() => setOpen(null)} size={'5xl'} isCentered>
                <ModalOverlay bg={'blackAlpha.800'} />
                <ModalContent bg={'bg.inverse'} color={'white'} marginX={3}>
                    <ModalCloseButton zIndex={2} />
                    <ModalBody padding={0}>
                        {current && <>
                            <Box position={'relative'} width={'full'} height={{ base: '60vh', md: '75vh' }}>
                                <Image src={current.url} alt={current.caption} fill sizes={'100vw'} style={{ objectFit: 'contain' }} priority />
                                {shown.length > 1 && <>
                                    <IconButton aria-label={'Previous photo'} icon={<CaretLeft size={22} />} position={'absolute'} left={2} top={'50%'}
                                        transform={'translateY(-50%)'} rounded={'full'} bg={'blackAlpha.600'} color={'white'} _hover={{ bg: 'blackAlpha.800' }}
                                        onClick={() => step(-1)} />
                                    <IconButton aria-label={'Next photo'} icon={<CaretRight size={22} />} position={'absolute'} right={2} top={'50%'}
                                        transform={'translateY(-50%)'} rounded={'full'} bg={'blackAlpha.600'} color={'white'} _hover={{ bg: 'blackAlpha.800' }}
                                        onClick={() => step(1)} />
                                </>}
                            </Box>
                            <Flex padding={4} gap={4} alignItems={'center'} justifyContent={'space-between'} flexWrap={'wrap'}>
                                <Box>
                                    {current.caption && <Text fontSize={'sm'}>{current.caption}</Text>}
                                    <Text fontSize={'xs'} color={'whiteAlpha.700'}>{open + 1} of {shown.length}</Text>
                                </Box>
                                <HStack>
                                    {shopLink &&
                                        <Link href={shopLink.href}>
                                            <Button size={'sm'} textTransform={'none'}>{shopLink.label}</Button>
                                        </Link>}
                                    <Link href={`/contact?about=${encodeURIComponent(current.caption || 'a photo in the gallery')}`}>
                                        <Button size={'sm'} variant={'outline'} color={'white'} textTransform={'none'} _hover={{ bg: 'whiteAlpha.200' }}>
                                            Ask about this
                                        </Button>
                                    </Link>
                                </HStack>
                            </Flex>
                        </>}
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>
    )
}

// Built ahead of time and refreshed at most every minute (and right after admin gallery edits),
// so no visitor waits for the page to be built. If a refresh fails (e.g. the database is
// unreachable), the error is thrown on purpose: Next.js then keeps serving the last good page
// instead of caching an empty gallery. Only during a build (no page to keep yet, or no
// database on a local machine) does it fall back to an empty page, refreshed within a minute.
export const getStaticProps = async () => {
    let photos, cats, content
    try {
        const { db } = await import('../lib/db')
        const { getContent } = await import('../lib/settings')
        const sql = await db()
        ;[photos, cats, content] = await Promise.all([
            sql`SELECT id, url, caption, category FROM gallery_photos ORDER BY position, created_at`,
            sql`SELECT slug, title, hidden FROM categories ORDER BY position, title`,
            getContent(sql)
        ])
    } catch (e) {
        if (process.env.NEXT_PHASE !== 'phase-production-build') throw e
        console.error('Gallery load failed during build:', e.message)
        return { props: { photos: [], categories: {} }, revalidate: 60 }
    }
    return {
        props: {
            content,
            photos,
            categories: Object.fromEntries(cats.map(c => [c.slug, { title: c.title, hidden: c.hidden }]))
        },
        revalidate: 60
    }
}

export default Gallery
