// Admin "Gallery" tab: photos of finished work and the workshop shown on /gallery.
// Add photos, write captions, tag them with a category, choose which rotate in the
// home page banner, reorder and remove.
import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Badge, Box, Button, Checkbox, Flex, HStack, IconButton, Image, Input, Select, SimpleGrid, Spinner, Stack, Switch, Text, Tooltip, VStack
} from '@chakra-ui/react'
import { ArrowLeft, ArrowRight, CloudArrowUp, Plus, PushPin, Trash } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import { useAdminCategories } from './useAdminCategories'
import { api } from '../../utils/api'
import { WORKSHOP_LABEL } from '../../utils/gallery'
import { uploadImage } from '../../utils/uploadImage'

// Photos uploaded before 2026-12-07 sit on Vercel Blob, mostly as full-size camera files.
const isOldBlobPhoto = (url) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url || '')

const AdminGallery = () => {
    const CATEGORIES = useAdminCategories()
    const [photos, setPhotos] = useState(null)
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(null)
    const [uploadCategory, setUploadCategory] = useState('')
    const [uploadInHero, setUploadInHero] = useState(true)
    const [uploading, setUploading] = useState('')
    const [captions, setCaptions] = useState({})
    const [removing, setRemoving] = useState(null)
    const [moving, setMoving] = useState('')
    const fileInput = useRef()
    const cancelRef = useRef()

    const load = () => {
        setError('')
        api('/api/admin/gallery').then(({ photos }) => setPhotos(photos)).catch(e => setError(e.message))
    }
    useEffect(load, [])

    const run = async (id, method, body, message) => {
        setBusy(id)
        try {
            const { photos } = await api('/api/admin/gallery', { method, body })
            setPhotos(photos)
            if (message) toast.info(message)
            return true
        } catch (e) {
            toast.error(e.message)
            return false
        } finally {
            setBusy(null)
        }
    }

    const addPhotos = async (files) => {
        const list = [...files].slice(0, 30)
        if (!list.length) return
        const uploaded = []
        try {
            for (const [i, file] of list.entries()) {
                setUploading(`Uploading ${i + 1} of ${list.length}…`)
                const url = await uploadImage(file, 'gallery')
                // The file name, tidied up, as a first caption to edit.
                const caption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
                uploaded.push({ url, caption: /^(img|dsc|pxl|image|photo)?\s?\d/i.test(caption) ? '' : caption })
            }
        } catch (e) {
            toast.error(`Upload failed: ${e.message}`)
        }
        setUploading('')
        if (uploaded.length) {
            await run('new', 'POST', { photos: uploaded, category: uploadCategory || null, inHero: uploadInHero },
                `${uploaded.length} photo${uploaded.length === 1 ? '' : 's'} added. Add a caption to each.`)
        }
    }

    // Moves old Blob photos to Supabase Storage, one at a time, in this browser: download,
    // shrink (uploadImage does that), upload, then point the gallery entry at the new copy.
    // The Blob originals are left in place as a backup.
    const moveOldPhotos = async () => {
        const old = photos.filter(p => isOldBlobPhoto(p.url))
        let moved = 0
        const failed = []
        for (const [i, p] of old.entries()) {
            setMoving(`Moving ${i + 1} of ${old.length}…`)
            try {
                const res = await fetch(p.url)
                if (!res.ok) throw new Error(`download failed (${res.status})`)
                const blob = await res.blob()
                const name = decodeURIComponent(p.url.split('/').pop().split('?')[0]) || 'photo.jpg'
                const url = await uploadImage(new File([blob], name, { type: blob.type || 'image/jpeg' }), 'gallery')
                const { photos: next } = await api('/api/admin/gallery', { method: 'PATCH', body: { id: p.id, url } })
                setPhotos(next)
                moved++
            } catch (e) {
                failed.push(e.message)
            }
        }
        setMoving('')
        if (moved) toast.info(`${moved} photo${moved === 1 ? '' : 's'} moved to Supabase and made smaller.`)
        if (failed.length) toast.error(`${failed.length} photo${failed.length === 1 ? '' : 's'} couldn’t be moved (${failed[0]}). Try again.`)
    }

    const saveCaption = (p) => {
        const caption = captions[p.id]
        if (caption === undefined || caption.trim() === p.caption) return
        run(p.id, 'PATCH', { id: p.id, caption }).then(ok => ok && setCaptions(c => { const n = { ...c }; delete n[p.id]; return n }))
    }

    if (!photos) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const categoryOptions = (
        <>
            <option value={''}>{WORKSHOP_LABEL}</option>
            {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}
        </>
    )

    return (
        <VStack alignItems={'stretch'} spacing={5} paddingY={2}>
            <Box borderWidth={1} rounded={'md'} padding={4}>
                <Text fontSize={'sm'} fontWeight={'semibold'} marginBottom={2}>Add photos</Text>
                <Stack direction={{ base: 'column', md: 'row' }} spacing={3}>
                    <Select value={uploadCategory} onChange={e => setUploadCategory(e.target.value)} aria-label={'Category for new photos'}>
                        {categoryOptions}
                    </Select>
                    <Button leftIcon={<Plus size={16} />} textTransform={'none'} flexShrink={0}
                        isLoading={!!uploading || busy === 'new'} loadingText={uploading || 'Saving…'}
                        onClick={() => fileInput.current?.click()}>
                        Choose photos
                    </Button>
                    <Input ref={fileInput} type={'file'} multiple accept={'image/png, image/jpeg, image/webp'} display={'none'}
                        onChange={e => { addPhotos(e.target.files); e.target.value = '' }} />
                </Stack>
                <Checkbox size={'sm'} marginTop={3} isChecked={uploadInHero} onChange={e => setUploadInHero(e.target.checked)}>
                    Also show the new photos in the home page banner
                </Checkbox>
                <Text fontSize={'xs'} color={'text.secondary'} marginTop={2}>
                    Pick the category first; new photos go at the start of the gallery. Up to 30 at a time.
                    The 8 newest also show on the home page under “Recent work”.
                </Text>
            </Box>

            {(() => {
                const n = photos.filter(p => isOldBlobPhoto(p.url)).length
                if (!n && !moving) return null
                return (
                    <Box borderWidth={1} borderColor={'border.strong'} rounded={'md'} padding={4} bg={'bg.subtle'}>
                        <Text fontSize={'sm'} fontWeight={'semibold'}>
                            {n} older photo{n === 1 ? ' is' : 's are'} stored on Vercel at full camera size
                        </Text>
                        <Text fontSize={'xs'} color={'text.secondary'} marginTop={1} marginBottom={3}>
                            Large photos load slowly on phones, so some may look missing on the gallery.
                            Moving them saves a smaller copy in Supabase. Captions, categories and order stay the same.
                            Keep this page open until it finishes.
                        </Text>
                        <Button size={'sm'} leftIcon={<CloudArrowUp size={16} />} textTransform={'none'}
                            isLoading={!!moving} loadingText={moving} isDisabled={!!busy || !!uploading}
                            onClick={moveOldPhotos}>
                            Move {n} photo{n === 1 ? '' : 's'} to Supabase
                        </Button>
                    </Box>
                )
            })()}

            <Text fontSize={'sm'} color={'text.secondary'}>
                {photos.length} photo{photos.length === 1 ? '' : 's'} on <a href={'/gallery'} target={'_blank'} rel={'noreferrer'}><u>/gallery</u></a>,
                in this order. Captions are what visitors and Google read, so describe the piece.
                {' '}{(() => {
                    const n = photos.filter(p => p.inHero).length
                    return n
                        ? `${n} rotate in the home page banner${n > 30 ? ' (the first 30 are used)' : ''}, in the same order.`
                        : 'None are switched on for the home page banner, so it shows the original workshop photos.'
                })()}
            </Text>

            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing={4}>
                {photos.map((p, i) => (
                    <VStack key={p.id} alignItems={'stretch'} spacing={2} borderWidth={1} rounded={'md'} padding={2}
                        opacity={busy === p.id ? 0.6 : 1}>
                        <Box position={'relative'} rounded={'md'} overflow={'hidden'} bg={'bg.muted'} style={{ aspectRatio: '4 / 3' }}>
                            <Image src={p.url} alt={p.caption} width={'100%'} height={'100%'} objectFit={'cover'} />
                            {p.inHero && <Badge position={'absolute'} top={2} left={2} colorScheme={'brand'} variant={'solid'} fontSize={'2xs'}>Banner</Badge>}
                        </Box>
                        <Input size={'sm'} placeholder={'Caption, e.g. Narra bed frame with slatted headboard'} maxLength={200}
                            aria-label={'Caption'} value={captions[p.id] ?? p.caption}
                            onChange={e => setCaptions(c => ({ ...c, [p.id]: e.target.value }))}
                            onBlur={() => saveCaption(p)}
                            onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} />
                        <Select size={'sm'} value={p.category || ''} aria-label={'Category'}
                            onChange={e => run(p.id, 'PATCH', { id: p.id, category: e.target.value || null })}>
                            {categoryOptions}
                        </Select>
                        <Flex as={'label'} alignItems={'center'} justifyContent={'space-between'} fontSize={'sm'} cursor={'pointer'} paddingX={1}>
                            Show in home banner
                            <Switch size={'sm'} colorScheme={'brand'} isChecked={!!p.inHero} isDisabled={!!busy}
                                onChange={e => run(p.id, 'PATCH', { id: p.id, inHero: e.target.checked },
                                    e.target.checked ? 'Added to the home page banner' : 'Removed from the home page banner')} />
                        </Flex>
                        <HStack justifyContent={'space-between'}>
                            <HStack spacing={1}>
                                <Tooltip label={'Move earlier'}>
                                    <IconButton size={'sm'} variant={'ghost'} aria-label={'Move earlier'} icon={<ArrowLeft size={16} />}
                                        isDisabled={i === 0 || !!busy} onClick={() => run(p.id, 'PATCH', { id: p.id, move: 'up' })} />
                                </Tooltip>
                                <Tooltip label={'Move later'}>
                                    <IconButton size={'sm'} variant={'ghost'} aria-label={'Move later'} icon={<ArrowRight size={16} />}
                                        isDisabled={i === photos.length - 1 || !!busy} onClick={() => run(p.id, 'PATCH', { id: p.id, move: 'down' })} />
                                </Tooltip>
                                <Tooltip label={'Move to the start'}>
                                    <IconButton size={'sm'} variant={'ghost'} aria-label={'Move to the start'} icon={<PushPin size={16} />}
                                        isDisabled={i === 0 || !!busy} onClick={() => run(p.id, 'PATCH', { id: p.id, move: 'first' })} />
                                </Tooltip>
                            </HStack>
                            <IconButton size={'sm'} variant={'ghost'} colorScheme={'red'} aria-label={'Remove photo'}
                                icon={<Trash size={16} />} isDisabled={!!busy} onClick={() => setRemoving(p)} />
                        </HStack>
                    </VStack>
                ))}
            </SimpleGrid>
            {!photos.length && <Text padding={6} textAlign={'center'} color={'text.secondary'} fontSize={'sm'}>No photos yet.</Text>}

            <AlertDialog isOpen={!!removing} leastDestructiveRef={cancelRef} onClose={() => setRemoving(null)}>
                <AlertDialogOverlay>
                    <AlertDialogContent>
                        <AlertDialogHeader fontSize={'md'}>Remove this photo from the gallery?</AlertDialogHeader>
                        <AlertDialogBody fontSize={'sm'}>
                            {removing?.caption ? `“${removing.caption}” ` : 'It '}will no longer show on the gallery page.
                            Products and the homepage are not affected.
                        </AlertDialogBody>
                        <AlertDialogFooter gap={2}>
                            <Button ref={cancelRef} variant={'ghost'} textTransform={'none'} onClick={() => setRemoving(null)}>Keep it</Button>
                            <Button colorScheme={'red'} textTransform={'none'} isLoading={busy === removing?.id}
                                onClick={async () => { await run(removing.id, 'DELETE', { id: removing.id }, 'Photo removed'); setRemoving(null) }}>
                                Remove photo
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </VStack>
    )
}

export default AdminGallery
