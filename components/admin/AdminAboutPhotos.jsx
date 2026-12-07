// Admin "About page photos" (in the Settings tab): swap any photo on the About page for
// one from the gallery or a new upload. Each change saves and shows on the site right away.
import {
    Badge, Box, Button, Flex, Image, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay,
    SimpleGrid, Spinner, Text, VStack
} from '@chakra-ui/react'
import { UploadSimple } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import { ABOUT_PHOTO_SLOTS, aboutPhoto } from '../../utils/aboutPhotos'
import { api } from '../../utils/api'
import { uploadImage } from '../../utils/uploadImage'

// Choose a photo for one slot: from the gallery, or upload a new one.
const PhotoPicker = ({ slot, onClose, onPick }) => {
    const [gallery, setGallery] = useState(null)
    const [uploading, setUploading] = useState(false)
    const fileInput = useRef()

    useEffect(() => {
        if (!slot) return
        api('/api/admin/gallery').then(r => setGallery(r.photos)).catch(e => { toast.error(e.message); setGallery([]) })
    }, [slot])

    const upload = async (file) => {
        if (!file) return
        setUploading(true)
        try {
            onPick({ url: await uploadImage(file, 'about'), alt: '' })
        } catch (e) {
            toast.error(`Upload failed: ${e.message}`)
        } finally {
            setUploading(false)
        }
    }

    return (
        <Modal isOpen={!!slot} onClose={onClose} size={'3xl'} scrollBehavior={'inside'}>
            <ModalOverlay />
            <ModalContent marginX={3}>
                <ModalHeader fontSize={'lg'}>Photo for “{slot?.label}”</ModalHeader>
                <ModalCloseButton />
                <ModalBody paddingBottom={6}>
                    <Button leftIcon={<UploadSimple size={16} />} textTransform={'none'} size={'sm'} isLoading={uploading}
                        loadingText={'Uploading…'} onClick={() => fileInput.current?.click()}>
                        Upload a new photo
                    </Button>
                    <input ref={fileInput} type={'file'} accept={'image/png, image/jpeg, image/webp'} hidden
                        onChange={e => { upload(e.target.files?.[0]); e.target.value = '' }} />
                    <Text fontSize={'sm'} color={'text.secondary'} marginTop={4} marginBottom={2}>Or pick one from the gallery:</Text>
                    {!gallery
                        ? <Spinner />
                        : <SimpleGrid columns={{ base: 2, sm: 3, md: 4 }} spacing={2}>
                            {gallery.map(g => (
                                <Box key={g.id} as={'button'} type={'button'} rounded={'md'} overflow={'hidden'} borderWidth={2}
                                    borderColor={'transparent'} _hover={{ borderColor: 'accent.solid' }} _focusVisible={{ borderColor: 'accent.solid' }}
                                    onClick={() => onPick({ url: g.url, alt: g.caption })} aria-label={g.caption || 'Gallery photo'}
                                    style={{ aspectRatio: '1 / 1' }} bg={'bg.muted'}>
                                    <Image src={g.url} alt={''} width={'100%'} height={'100%'} objectFit={'cover'} loading={'lazy'} />
                                </Box>
                            ))}
                        </SimpleGrid>}
                    {gallery && !gallery.length && <Text fontSize={'sm'}>No gallery photos yet.</Text>}
                </ModalBody>
            </ModalContent>
        </Modal>
    )
}

const AdminAboutPhotos = () => {
    const [photos, setPhotos] = useState(null)
    const [error, setError] = useState('')
    const [picking, setPicking] = useState(null)
    const [saving, setSaving] = useState(null)

    const load = () => {
        setError('')
        api('/api/admin/settings').then(r => setPhotos(r.aboutPhotos || {})).catch(e => setError(e.message))
    }
    useEffect(load, [])

    const save = async (key, value) => {
        const next = { ...photos }
        if (value) next[key] = value
        else delete next[key]
        setSaving(key)
        try {
            const { aboutPhotos } = await api('/api/admin/settings', { method: 'PATCH', body: { aboutPhotos: next } })
            setPhotos(aboutPhotos)
            toast.info(value ? 'Photo changed. It shows on the About page now.' : 'Original photo restored.')
        } catch (e) {
            toast.error(e.message)
        } finally {
            setSaving(null)
        }
    }

    if (!photos) {
        return (
            <Flex justifyContent={'center'} paddingY={8}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    return (
        <Box borderWidth={1} rounded={'md'} padding={{ base: 4, md: 6 }} marginTop={8} maxWidth={'5xl'}>
            <Text fontWeight={'semibold'} fontSize={'lg'}>About page photos</Text>
            <Text fontSize={'sm'} color={'text.secondary'}>
                Swap any photo on the <a href={'/about'} target={'_blank'} rel={'noreferrer'}><u>About page</u></a> for
                one from the gallery or a new upload. Changes show right away.
            </Text>
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} marginTop={5}>
                {ABOUT_PHOTO_SLOTS.map(slot => {
                    const current = aboutPhoto(photos, slot.key)
                    const changed = !!photos[slot.key]
                    return (
                        <VStack key={slot.key} alignItems={'stretch'} spacing={2} opacity={saving === slot.key ? 0.6 : 1}>
                            <Box position={'relative'} rounded={'md'} overflow={'hidden'} bg={'bg.muted'} style={{ aspectRatio: '4 / 3' }}>
                                <Image src={current.url} alt={current.alt} width={'100%'} height={'100%'} objectFit={'cover'} />
                                {changed && <Badge position={'absolute'} top={2} left={2} colorScheme={'brand'} variant={'solid'} fontSize={'2xs'}>Changed</Badge>}
                            </Box>
                            <Text fontSize={'xs'} fontWeight={'semibold'}>{slot.label}</Text>
                            <Flex gap={1} flexWrap={'wrap'}>
                                <Button size={'xs'} textTransform={'none'} isDisabled={!!saving} onClick={() => setPicking(slot)}>Change</Button>
                                {changed && <Button size={'xs'} variant={'ghost'} textTransform={'none'} isDisabled={!!saving}
                                    onClick={() => save(slot.key, null)}>Use original</Button>}
                            </Flex>
                        </VStack>
                    )
                })}
            </SimpleGrid>
            <PhotoPicker slot={picking} onClose={() => setPicking(null)}
                onPick={(value) => { const key = picking.key; setPicking(null); save(key, value) }} />
        </Box>
    )
}

export default AdminAboutPhotos
