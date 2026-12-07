// A delivery truck that drives across the bottom of the screen with "Free Delivery" on its
// side, once per page load (open or refresh), a moment after the page appears. It stops
// in the middle so people can read it, then drives off. Tapping it opens the shop.
//
// Everyone sees it on every visit. It says "Free Delivery" only when free delivery is really
// on (admin → Settings → Delivery: a ₱0 fee, or a "free over" amount); otherwise it says
// "We Deliver", so the site never promises free delivery the checkout then charges for.
// People who prefer reduced motion get the truck fading in and out in place instead.
// Admins can preview the free-delivery version by adding ?truck=preview to any page.
import { Box, Image, Text, keyframes, usePrefersReducedMotion } from '@chakra-ui/react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { deliveryPromo, useDelivery } from '../utils/delivery'

const DURATION = 8 // seconds on screen

// In from the left, pause in the middle, out to the right.
const drive = keyframes`
    0%   { transform: translateX(-100%); }
    30%  { transform: translateX(calc(50vw - 50%)); }
    68%  { transform: translateX(calc(50vw - 50%)); }
    100% { transform: translateX(100vw); }
`
// Small brake-dip when it stops and a lean when it pulls away.
const lean = keyframes`
    0%, 27%  { transform: rotate(0deg); }
    31%      { transform: rotate(1.2deg); }
    35%, 68% { transform: rotate(0deg); }
    72%      { transform: rotate(-1.2deg); }
    77%, 100% { transform: rotate(0deg); }
`
const fade = keyframes`
    0%, 100% { opacity: 0; }
    10%, 85% { opacity: 1; }
`

// The wooden cargo panel of /public/delivery/truck.png, as fractions of the image.
const CARGO_PANEL = { left: '45%', top: '25%', width: '35%', height: '29%' }

const FreeDeliveryNotice = () => {
    const router = useRouter()
    const isAdmin = useSelector(state => state.session.profile.isAdmin)
    const preview = isAdmin && router.query.truck === 'preview'
    const delivery = useDelivery() // null until the delivery settings have loaded
    const promo = !delivery ? null
        : deliveryPromo(delivery)
        || (preview ? { title: 'Free Delivery', text: 'Enjoy free delivery on every furniture order.' } : null)
        || { title: 'We Deliver', text: 'Handmade furniture delivered straight to your door.', sub: 'Straight to your door' }
    const reduceMotion = usePrefersReducedMotion()
    const [show, setShow] = useState(false)

    // Once per page load: Layout stays mounted while moving between pages, so this
    // runs again only on a fresh visit or a refresh.
    useEffect(() => {
        if (!promo) return
        setShow(false)
        const start = window.setTimeout(() => setShow(true), 1200)
        const stop = window.setTimeout(() => setShow(false), 1200 + DURATION * 1000)
        return () => { window.clearTimeout(start); window.clearTimeout(stop) }
    }, [!!promo, preview]) // eslint-disable-line react-hooks/exhaustive-deps

    if (!show || !promo || (router.pathname.startsWith('/admin') && !preview)) return null

    // "on orders of ₱X or more" → shown under the headline; nothing extra when every order is free.
    const sub = promo.sub || promo.text.replace(/^Enjoy free delivery /, '').replace(/\.$/, '')

    return (
        <Box position={'fixed'} left={0} right={0} bottom={{ base: 3, md: 5 }} zIndex={'toast'} pointerEvents={'none'} overflow={'hidden'}>
            <Box
                as={Link}
                href={'/products'}
                aria-label={`${promo.title}: ${promo.text} Shop furniture`}
                onClick={() => setShow(false)}
                pointerEvents={'auto'}
                display={'block'}
                position={'relative'}
                width={{ base: '220px', md: '320px' }}
                animation={reduceMotion ? `${fade} ${DURATION}s ease forwards` : `${drive} ${DURATION}s cubic-bezier(.45,.05,.35,1) forwards`}
                style={reduceMotion ? { transform: 'translateX(calc(50vw - 50%))' } : undefined}
                _focusVisible={{ outline: '3px solid', outlineColor: 'gold.300', outlineOffset: '2px', borderRadius: 'md' }}>
                <Box position={'relative'} animation={reduceMotion ? undefined : `${lean} ${DURATION}s linear forwards`} transformOrigin={'bottom center'}>
                    <Image
                        src={'/delivery/truck.png'}
                        alt={''}
                        width={'full'}
                        height={'auto'}
                        style={{ mixBlendMode: 'multiply' }}
                        draggable={false} />
                    <Box position={'absolute'} {...CARGO_PANEL} display={'flex'} flexDirection={'column'} alignItems={'center'}
                        justifyContent={'center'} textAlign={'center'} color={'gray.900'} paddingX={1}>
                        <Text fontSize={{ base: '11px', md: '15px' }} fontWeight={'black'} lineHeight={1.05} textTransform={'uppercase'}>
                            {promo.title}
                        </Text>
                        {sub && <Text fontSize={{ base: '8px', md: '10px' }} fontWeight={'semibold'} lineHeight={1.2} marginTop={1} noOfLines={2}>{sub}</Text>}
                    </Box>
                </Box>
            </Box>
            {/* the same message for screen readers, announced once */}
            <Text role={'status'} position={'absolute'} width={'1px'} height={'1px'} overflow={'hidden'} clipPath={'inset(50%)'}>
                {promo.title}: {promo.text}
            </Text>
        </Box>
    )
}

export default FreeDeliveryNotice
