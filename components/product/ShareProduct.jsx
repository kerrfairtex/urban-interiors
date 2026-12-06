// Share a product the way most shops do it:
// - phones (and tablets) open the device's own share sheet, which lists every app installed;
// - elsewhere, a small panel with the product, one-tap buttons for the usual networks,
//   and the link with a Copy button that confirms in place.
import {
    Box, Button, Flex, HStack, IconButton, Image, Input, InputGroup, InputRightElement, Link, Modal, ModalBody,
    ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, SimpleGrid, Text, Tooltip, VisuallyHidden,
    useDisclosure, useToast
} from '@chakra-ui/react'
import { Check, Copy, EnvelopeSimple, ShareNetwork } from 'phosphor-react'
import { SiFacebook, SiMessenger, SiPinterest, SiViber, SiWhatsapp } from 'react-icons/si'
import { useRef, useState } from 'react'

const SHOP = 'Ka Elton Furniture'

const XLogo = (props) => (
    <svg viewBox={'0 0 24 24'} width={'1em'} height={'1em'} fill={'currentColor'} aria-hidden {...props}>
        <path d={'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'} />
    </svg>
)

// Touch screens get the device share sheet; it is the most familiar option there.
const prefersDeviceShare = () =>
    typeof navigator !== 'undefined' && !!navigator.share &&
    typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

const writeClipboard = async (text) => {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const copied = document.execCommand('copy')
    field.remove()
    if (!copied) throw new Error('copy failed')
}

const Network = ({ label, icon, color, onClick }) => (
    <Flex as={'button'} type={'button'} onClick={onClick} flexDirection={'column'} alignItems={'center'} gap={1.5}
        paddingX={{ base: 0.5, sm: 2 }} paddingY={2} minWidth={0} rounded={'md'} _hover={{ bg: 'bg.subtle' }} _focusVisible={{ boxShadow: 'outline' }}>
        <Flex boxSize={{ base: '44px', sm: '48px' }} flexShrink={0} rounded={'full'} bg={color} color={'white'} alignItems={'center'} justifyContent={'center'} fontSize={'22px'}>
            {icon}
        </Flex>
        <Text fontSize={'xs'} color={'text.primary'}>{label}</Text>
    </Flex>
)

/**
 * variant 'icon': a round icon button (product cards, sits over the photo).
 * variant 'button': an outlined "Share" button (product page).
 */
const ShareProduct = ({ url, title, image, price, variant = 'button' }) => {
    const toast = useToast()
    const panel = useDisclosure()
    const [copied, setCopied] = useState(false)
    const linkRef = useRef()

    const link = () => url
        ? new URL(url, window.location.origin).toString()
        : `${window.location.origin}${window.location.pathname}`
    const text = price ? `${title} – ${price} | ${SHOP}` : `${title} | ${SHOP}`

    const open = (shareUrl) => {
        // Desktop: a small window like the networks expect; phones: a new tab or the app.
        const popup = window.matchMedia?.('(pointer: fine)').matches ? 'width=640,height=640' : ''
        window.open(shareUrl, '_blank', `noopener,noreferrer${popup ? `,${popup}` : ''}`)
    }

    const copy = async () => {
        try {
            await writeClipboard(link())
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
        } catch {
            linkRef.current?.select()
            toast({ title: 'Press and hold the link to copy it', status: 'info', duration: 4000, isClosable: true })
        }
    }

    const start = async (event) => {
        event.preventDefault()
        event.stopPropagation()
        if (prefersDeviceShare()) {
            try {
                await navigator.share({ title: text, text, url: link() })
                return
            } catch (error) {
                if (error.name === 'AbortError') return // the customer closed the share sheet
            }
        }
        setCopied(false)
        panel.onOpen()
    }

    const u = () => encodeURIComponent(link())
    const touch = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches
    const networks = [
        { label: 'Facebook', color: '#1877F2', icon: <SiFacebook />, go: () => open(`https://www.facebook.com/sharer/sharer.php?u=${u()}`) },
        // These two open the app, so they are offered on phones only.
        touch && { label: 'Messenger', color: '#0866FF', icon: <SiMessenger />, go: () => { window.location.href = `fb-messenger://share/?link=${u()}` } },
        touch && { label: 'Viber', color: '#7360F2', icon: <SiViber />, go: () => { window.location.href = `viber://forward?text=${encodeURIComponent(`${text}\n${link()}`)}` } },
        { label: 'WhatsApp', color: '#25D366', icon: <SiWhatsapp />, go: () => open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${link()}`)}`) },
        { label: 'Pinterest', color: '#E60023', icon: <SiPinterest />, go: () => {
            const media = image ? `&media=${encodeURIComponent(new URL(image, window.location.origin).toString())}` : ''
            open(`https://www.pinterest.com/pin/create/button/?url=${u()}${media}&description=${encodeURIComponent(text)}`)
        } },
        { label: 'X', color: '#000000', icon: <XLogo />, go: () => open(`https://x.com/intent/post?url=${u()}&text=${encodeURIComponent(text)}`) },
        { label: 'Email', color: '#6B5B45', icon: <EnvelopeSimple weight={'fill'} />, go: () => {
            window.location.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(`I found this at ${SHOP}:\n${title}${price ? ` – ${price}` : ''}\n${link()}`)}`
        } }
    ].filter(Boolean)

    const marketplace = async () => {
        // Copy first: once the new tab has focus, the browser refuses to write to the clipboard.
        await copy()
        window.open('https://www.facebook.com/marketplace/create/item', '_blank', 'noopener,noreferrer')
    }

    return (
        // Events from the panel bubble through React to the product card; stop them here.
        <Box as={'span'} display={'contents'} onClick={(e) => e.stopPropagation()}>
            {variant === 'icon'
                ? <Tooltip hasArrow label={'Share'} placement={'right'} textColor={'white'} bgColor={'bg.inverse'}>
                    <IconButton
                        aria-label={`Share ${title}`}
                        variant={'ghost'}
                        position={'absolute'}
                        top={2}
                        left={2}
                        zIndex={2}
                        rounded={'full'}
                        shadow={'md'}
                        bgColor={'bg.surface'}
                        icon={<ShareNetwork size={20} />}
                        _hover={{ bgColor: 'gold.500', color: 'white' }}
                        onClick={start} />
                </Tooltip>
                : <Button size={'sm'} height={10} variant={'ghost'} borderWidth={1} borderColor={'border.strong'} textTransform={'none'}
                    leftIcon={<ShareNetwork size={18} />} aria-label={`Share ${title}`} onClick={start}>
                    Share
                </Button>}

            <Modal isOpen={panel.isOpen} onClose={panel.onClose} isCentered size={'md'} motionPreset={'slideInBottom'}>
                <ModalOverlay />
                <ModalContent marginX={4} rounded={'lg'}>
                    <ModalHeader fontSize={'lg'} paddingBottom={2}>Share this piece</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody paddingBottom={6}>
                        <HStack spacing={3} padding={3} borderWidth={1} rounded={'md'} marginBottom={5}>
                            {image && <Image src={image} alt={''} boxSize={'56px'} objectFit={'cover'} rounded={'md'} flexShrink={0} />}
                            <Box minWidth={0}>
                                <Text fontSize={'sm'} fontWeight={'semibold'} noOfLines={2}>{title}</Text>
                                {price && <Text fontSize={'sm'} color={'text.secondary'}>{price}</Text>}
                            </Box>
                        </HStack>

                        <SimpleGrid columns={4} spacing={1} marginBottom={5} role={'group'} aria-label={'Share to'}>
                            {networks.map(n => <Network key={n.label} label={n.label} icon={n.icon} color={n.color} onClick={n.go} />)}
                        </SimpleGrid>

                        <Text as={'label'} htmlFor={'share-link'} fontSize={'xs'} fontWeight={'semibold'} color={'text.secondary'} textTransform={'uppercase'} letterSpacing={'wide'}>
                            Product link
                        </Text>
                        <InputGroup size={'md'} marginTop={1}>
                            <Input id={'share-link'} ref={linkRef} readOnly value={panel.isOpen ? link() : ''} paddingRight={'6.5rem'}
                                fontSize={{ base: 'md', sm: 'sm' }} onFocus={e => e.target.select()} />
                            <InputRightElement width={'6rem'} paddingRight={1}>
                                <Button size={'sm'} width={'full'} textTransform={'none'} onClick={copy}
                                    leftIcon={copied ? <Check size={16} weight={'bold'} /> : <Copy size={16} />}
                                    variant={copied ? 'solid' : 'outline'}>
                                    {copied ? 'Copied' : 'Copy'}
                                </Button>
                            </InputRightElement>
                        </InputGroup>
                        <VisuallyHidden aria-live={'polite'}>{copied ? 'Link copied' : ''}</VisuallyHidden>

                        <Text fontSize={'xs'} color={'text.secondary'} marginTop={4}>
                            Posting on Facebook Marketplace?{' '}
                            <Link as={'button'} type={'button'} color={'accent.text'} textDecoration={'underline'} onClick={marketplace}>
                                Copy the link and open Marketplace
                            </Link>
                        </Text>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>
    )
}

export default ShareProduct
