// A delivery truck that drives across the bottom of the screen with "Free Delivery" on its
// side, once per page load (open or refresh), a moment after the page appears. It stops
// in the middle so people can read it, then drives off. Tapping it opens the shop.
//
// Everyone sees it on every visit. It says "Free Delivery" only when free delivery is really
// on (admin → Settings → Delivery: a ₱0 fee, or a "free over" amount); otherwise it says
// "We Deliver", so the site never promises free delivery the checkout then charges for.
// People who prefer reduced motion get the truck fading in and out in place instead.
// Admins can preview the free-delivery version by adding ?truck=preview to any page.
import { Box, Text, keyframes, usePrefersReducedMotion } from '@chakra-ui/react'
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
const bump = keyframes`
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-1.5px); }
`
const spin = keyframes`
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
`
const puff = keyframes`
    0%   { opacity: 0.55; transform: translate(0, 0) scale(0.5); }
    100% { opacity: 0; transform: translate(-28px, -10px) scale(1.4); }
`
const fade = keyframes`
    0%, 100% { opacity: 0; }
    10%, 85% { opacity: 1; }
`

// Fixed colours (not theme variables), so the truck looks the same in light and dark mode
// and can't lose its paint if the theme changes. Palm-green box, pine lettering, umber cab.
const BOX = '#1E5B3C'
const LETTERING = '#F3EADB'
const DARK = '#2B1D14'

const Wheel = ({ cx, moving }) => (
    <g style={moving ? { animation: `${spin} 0.45s linear infinite`, transformBox: 'fill-box', transformOrigin: 'center' } : undefined}>
        <circle cx={cx} cy={122} r={17} fill={DARK} />
        <circle cx={cx} cy={122} r={8} fill={'#cfd3d8'} />
        <path d={`M${cx - 7} 122h14M${cx} 115v14`} stroke={DARK} strokeWidth={2.5} strokeLinecap={'round'} />
    </g>
)

const Truck = ({ moving }) => (
    <svg viewBox={'0 0 360 142'} width={'100%'} height={'100%'} aria-hidden={'true'} style={{ overflow: 'visible' }}>
        {/* exhaust puffs behind the truck */}
        {moving && [0, 0.3, 0.6].map(d => (
            <circle key={d} cx={6} cy={112} r={7} fill={'#b9bec5'}
                style={{ animation: `${puff} 0.9s ease-out ${d}s infinite`, transformBox: 'fill-box', transformOrigin: 'center' }} />
        ))}
        {/* shadow */}
        <ellipse cx={180} cy={139} rx={170} ry={4} fill={'rgba(0,0,0,0.18)'} />
        <g style={moving ? { animation: `${bump} 0.3s ease-in-out infinite` } : undefined}>
            {/* cargo box */}
            <rect x={10} y={8} width={232} height={102} rx={10} fill={BOX} />
            <rect x={10} y={8} width={232} height={102} rx={10} fill={'none'} stroke={'rgba(0,0,0,0.25)'} strokeWidth={2} />
            <rect x={10} y={100} width={232} height={10} fill={'rgba(0,0,0,0.22)'} />
            {/* chassis */}
            <rect x={14} y={108} width={326} height={10} rx={3} fill={DARK} />
            {/* cab */}
            <path d={'M248 36h52c8 0 14 4 18 10l18 28c3 5 4 9 4 14v22H248z'} fill={DARK} />
            <path d={'M258 46h38c5 0 8 2 10 6l13 22h-61z'} fill={'#bfe3f2'} />
            <rect x={262} y={84} width={14} height={4} rx={2} fill={'#cfd3d8'} />
            <circle cx={338} cy={98} r={4} fill={'#ffd66b'} />
        </g>
        <Wheel cx={62} moving={moving} />
        <Wheel cx={196} moving={moving} />
        <Wheel cx={300} moving={moving} />
    </svg>
)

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
        <Box position={'fixed'} left={0} right={0} zIndex={'toast'} pointerEvents={'none'}
            // Phones: drives just above the tab bar. Wide screens: along the bottom edge.
            bottom={{ base: 'calc(var(--tabbar-height) + env(safe-area-inset-bottom) + 8px)', lg: 5 }}
            overflow={'hidden'} height={{ base: '108px', md: '142px' }}>
            <Box
                as={Link}
                href={'/products'}
                aria-label={`${promo.title}: ${promo.text} Shop furniture`}
                onClick={() => setShow(false)}
                pointerEvents={'auto'}
                display={'block'}
                position={'absolute'}
                left={0}
                bottom={0}
                width={{ base: '274px', md: '360px' }}
                height={{ base: '108px', md: '142px' }}
                animation={reduceMotion ? `${fade} ${DURATION}s ease forwards` : `${drive} ${DURATION}s cubic-bezier(.45,.05,.35,1) forwards`}
                style={reduceMotion ? { transform: 'translateX(calc(50vw - 50%))' } : undefined}
                _focusVisible={{ outline: '3px solid', outlineColor: 'accent.solid', outlineOffset: '2px', borderRadius: 'md' }}>
                <Box position={'relative'} width={'full'} height={'full'}
                    animation={reduceMotion ? undefined : `${lean} ${DURATION}s linear forwards`} transformOrigin={'bottom center'}>
                    <Truck moving={!reduceMotion} />
                    {/* the words painted on the cargo box */}
                    <Box position={'absolute'} left={'3.5%'} top={'7%'} width={'63%'} height={'68%'}
                        display={'flex'} flexDirection={'column'} alignItems={'center'} justifyContent={'center'}
                        textAlign={'center'} color={LETTERING} paddingX={2}>
                        <Text fontSize={{ base: '9px', md: '11px' }} fontWeight={'bold'} letterSpacing={'0.14em'} opacity={0.75}>
                            KA ELTON FURNITURE
                        </Text>
                        <Text fontFamily={'heading'} fontSize={{ base: 'xl', md: '2xl' }} fontWeight={700} lineHeight={1.05} textTransform={'uppercase'}>
                            {promo.title}
                        </Text>
                        {sub && <Text fontSize={{ base: '10px', md: 'xs' }} fontWeight={'semibold'} marginTop={0.5} noOfLines={2}>{sub}</Text>}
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
