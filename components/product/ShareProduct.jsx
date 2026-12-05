import { Button, Menu, MenuButton, MenuItem, MenuList, useToast } from '@chakra-ui/react'
import { ShareNetwork } from 'phosphor-react'

const facebookShare = 'https://www.facebook.com/sharer/sharer.php?u='
const marketplaceCreate = 'https://www.facebook.com/marketplace/create/item'

const ShareProduct = ({ url, title, onClick, floating = false }) => {
    const toast = useToast()

    const getShareUrl = () => {
        if (url) return new URL(url, window.location.origin).toString()
        return window.location.href.split('#')[0]
    }

    const copyLink = async (hint) => {
        const productUrl = getShareUrl()
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(productUrl)
            } else {
                const field = document.createElement('textarea')
                field.value = productUrl
                field.setAttribute('readonly', '')
                field.style.position = 'fixed'
                field.style.opacity = '0'
                document.body.appendChild(field)
                field.select()
                const copied = document.execCommand('copy')
                field.remove()
                if (!copied) throw new Error('copy failed')
            }
            toast({ title: 'Product link copied', description: hint, status: 'success', duration: hint ? 5000 : 2500, isClosable: true })
        } catch {
            toast({ title: 'Could not copy link', description: productUrl, status: 'error', duration: 4000, isClosable: true })
        }
    }

    const openFacebookShare = () => {
        const shareUrl = `${facebookShare}${encodeURIComponent(getShareUrl())}`
        window.open(shareUrl, '_blank', 'noopener,noreferrer,width=640,height=640')
    }

    const shareToDevice = async () => {
        const productUrl = getShareUrl()
        if (navigator.share) {
            try {
                await navigator.share({ title, url: productUrl })
            } catch (error) {
                if (error.name !== 'AbortError') copyLink('Paste it in Instagram or TikTok.')
            }
            return
        }
        // Most desktop browsers have no share menu: copy the link instead.
        await copyLink('Paste it in your Instagram or TikTok post or message.')
    }

    return (
        <Menu placement={'bottom-end'}>
            <MenuButton
                as={Button}
                size={'sm'}
                variant={'ghost'}
                borderWidth={1}
                borderColor={'border.strong'}
                leftIcon={<ShareNetwork size={17} />}
                aria-label={`Share ${title}`}
                onClick={onClick}
                onKeyDown={onClick}
                position={floating ? 'absolute' : 'relative'}
                top={floating ? 2 : undefined}
                left={floating ? 2 : undefined}
                zIndex={floating ? 2 : undefined}
                bgColor={'bg.surface'}
                shadow={'sm'}
            >
                Share
            </MenuButton>
            <MenuList zIndex={20} onClick={(event) => event.stopPropagation()}>
                <MenuItem onClick={(event) => { event.stopPropagation(); openFacebookShare() }}>Facebook or a Facebook group</MenuItem>
                <MenuItem onClick={(event) => {
                    event.stopPropagation()
                    // Copy first: once the new tab has focus, the browser refuses to write to the clipboard.
                    copyLink('Paste it in your Marketplace listing description.')
                    window.open(marketplaceCreate, '_blank', 'noopener,noreferrer')
                }}>Facebook Marketplace (copy link)</MenuItem>
                <MenuItem onClick={(event) => { event.stopPropagation(); shareToDevice() }}>Instagram or TikTok (share menu)</MenuItem>
                <MenuItem onClick={(event) => { event.stopPropagation(); copyLink() }}>Copy product link</MenuItem>
            </MenuList>
        </Menu>
    )
}

export default ShareProduct
