// /contact: ways to reach the shop, the workshop location, and a message form that
// lands in admin Inquiries (and the owner's email when that is set up).
import {
    Box, Button, Flex, FormControl, FormHelperText, FormLabel, Grid, HStack, Icon, Input, Select, Stack, Text, Textarea, VStack
} from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { At, ChatCircleText, CheckCircle, Clock, MapPinLine, MessengerLogo, NavigationArrow, Phone, WhatsappLogo } from 'phosphor-react'
import { useEffect, useState } from 'react'

import Meta from '../components/meta/Meta'
import { api } from '../utils/api'
import { contactLinks, useContent } from '../utils/content'

export const SUBJECTS = ['General question', 'Custom furniture', 'IKEA assembly', 'Delivery', 'An order I placed', 'Gallery photo']

const Channel = ({ icon, title, detail, href, external }) => (
    <Flex as={'a'} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}
        gap={4} alignItems={'center'} padding={4} borderWidth={1} rounded={'lg'} bg={'bg.surface'}
        transition={'all .3s'} _hover={{ borderColor: 'gold.500', boxShadow: 'sm' }}>
        <Flex boxSize={11} rounded={'full'} bg={'accent.subtle'} color={'accent.text'} alignItems={'center'} justifyContent={'center'} flexShrink={0}>
            <Icon as={icon} boxSize={6} weight={'duotone'} />
        </Flex>
        <Box>
            <Text fontWeight={'semibold'} fontSize={'sm'}>{title}</Text>
            <Text fontSize={'sm'} color={'text.secondary'}>{detail}</Text>
        </Box>
    </Flex>
)

const Contact = () => {
    const router = useRouter()
    const biz = contactLinks(useContent())
    const empty = { name: '', phone: '', email: '', subject: SUBJECTS[0], message: '', website: '' }
    const [form, setForm] = useState(empty)
    const [sending, setSending] = useState(false)
    const [error, setError] = useState('')
    const [sent, setSent] = useState(false)
    const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    // "Ask about this" in the gallery opens this page with the photo's caption.
    useEffect(() => {
        if (!router.isReady || !router.query.about) return
        const about = String(router.query.about).slice(0, 200)
        setForm(f => ({ ...f, subject: 'Gallery photo', message: f.message || `Hi! I saw this in your gallery: "${about}". ` }))
    }, [router.isReady, router.query.about])

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setSending(true)
        try {
            await api('/api/inquiries', { method: 'POST', body: form })
            setSent(true)
            setForm(empty)
        } catch (err) {
            setError(err.message)
        } finally {
            setSending(false)
        }
    }

    return (
        <Box as={'section'} bg={'bg.subtle'} minHeight={'70vh'} paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 10, md: 14 }}>
            <Meta title={'Contact us | Ka Elton Furniture'}
                description={`Call, text or message Ka Elton Furniture, or visit the workshop in ${biz.address}.`} />

            <Text color={'accent.text'} fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.2em'} textTransform={'uppercase'}>
                We’re happy to help
            </Text>
            <Text as={'h1'} color={'text.primary'} fontSize={{ base: '3xl', md: '5xl' }} fontWeight={'semibold'} letterSpacing={'-0.04em'} marginTop={2}>
                Contact us
            </Text>
            <Text color={'text.secondary'} fontSize={{ base: 'sm', md: 'md' }} marginTop={3} maxWidth={'2xl'}>
                Ask about a piece, a custom size or finish, delivery, or IKEA assembly. Send a photo or a sketch of what
                you have in mind through Messenger and we’ll give you a price.
            </Text>

            <Grid templateColumns={{ base: '1fr', lg: '1fr 1.1fr' }} gap={{ base: 8, lg: 12 }} marginTop={10} alignItems={'start'}>
                <VStack alignItems={'stretch'} spacing={3}>
                    <Channel icon={Phone} title={'Call us'} detail={biz.phone} href={biz.tel} />
                    <Channel icon={ChatCircleText} title={'Send a text'} detail={biz.phone} href={biz.sms} />
                    <Channel icon={MessengerLogo} title={'Message us on Messenger'} detail={'Best for sending photos'} href={biz.messengerLink} external />
                    {biz.whatsappLink &&
                        <Channel icon={WhatsappLogo} title={'Chat on WhatsApp'} detail={biz.whatsapp} href={biz.whatsappLink} external />}
                    {biz.email &&
                        <Channel icon={At} title={'Email us'} detail={biz.email} href={`mailto:${biz.email}`} />}
                    {biz.hours &&
                        <Flex gap={4} alignItems={'center'} padding={4} borderWidth={1} rounded={'lg'} bg={'bg.surface'}>
                            <Flex boxSize={11} rounded={'full'} bg={'accent.subtle'} color={'accent.text'} alignItems={'center'} justifyContent={'center'} flexShrink={0}>
                                <Icon as={Clock} boxSize={6} weight={'duotone'} />
                            </Flex>
                            <Box>
                                <Text fontWeight={'semibold'} fontSize={'sm'}>Opening hours</Text>
                                <Text fontSize={'sm'} color={'text.secondary'} whiteSpace={'pre-line'}>{biz.hours}</Text>
                            </Box>
                        </Flex>}

                    <Box borderWidth={1} rounded={'lg'} bg={'bg.surface'} overflow={'hidden'} marginTop={3}>
                        <HStack padding={4} spacing={4} alignItems={'start'}>
                            <Flex boxSize={11} rounded={'full'} bg={'accent.subtle'} color={'accent.text'} alignItems={'center'} justifyContent={'center'} flexShrink={0}>
                                <Icon as={MapPinLine} boxSize={6} weight={'duotone'} />
                            </Flex>
                            <Box flex={1}>
                                <Text fontWeight={'semibold'} fontSize={'sm'}>Our workshop</Text>
                                <Text as={'address'} fontStyle={'normal'} fontSize={'sm'} color={'text.secondary'}>{biz.address}</Text>
                                <Text fontSize={'xs'} color={'text.muted'} marginTop={1}>Please call or message before visiting so we can meet you.</Text>
                            </Box>
                            <Button as={'a'} href={biz.mapsLink} target={'_blank'} rel={'noopener'} size={'sm'} variant={'outline'}
                                leftIcon={<NavigationArrow size={16} />} textTransform={'none'} flexShrink={0}>
                                Directions
                            </Button>
                        </HStack>
                        <Box as={'iframe'} title={'Map of the workshop location'} src={biz.mapsEmbed} width={'100%'} height={'260px'}
                            border={0} loading={'lazy'} referrerPolicy={'no-referrer-when-downgrade'} display={'block'} />
                    </Box>
                </VStack>

                <Box bg={'bg.surface'} borderWidth={1} rounded={'lg'} padding={{ base: 5, md: 8 }}>
                    {sent
                        ? <VStack spacing={3} paddingY={10} textAlign={'center'}>
                            <Icon as={CheckCircle} boxSize={12} color={'green.500'} weight={'fill'} />
                            <Text fontWeight={'semibold'} fontSize={'lg'}>Message sent. Salamat!</Text>
                            <Text fontSize={'sm'} color={'text.secondary'} maxWidth={'sm'}>
                                We’ll reply by phone or email. For a faster answer, call or message us on Messenger.
                            </Text>
                            <Button variant={'ghost'} textTransform={'none'} onClick={() => setSent(false)}>Send another message</Button>
                        </VStack>
                        : <Stack as={'form'} onSubmit={submit} spacing={4}>
                            <Text fontWeight={'semibold'} fontSize={'lg'}>Send us a message</Text>
                            <FormControl isRequired>
                                <FormLabel fontSize={'sm'}>Your name</FormLabel>
                                <Input name={'name'} value={form.name} onChange={set} maxLength={100} autoComplete={'name'} focusBorderColor={'gold.500'} />
                            </FormControl>
                            <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                                <FormControl>
                                    <FormLabel fontSize={'sm'}>Phone</FormLabel>
                                    <Input name={'phone'} type={'tel'} value={form.phone} onChange={set} maxLength={40} autoComplete={'tel'}
                                        placeholder={'09xx xxx xxxx'} focusBorderColor={'gold.500'} />
                                </FormControl>
                                <FormControl>
                                    <FormLabel fontSize={'sm'}>Email</FormLabel>
                                    <Input name={'email'} type={'email'} value={form.email} onChange={set} maxLength={200} autoComplete={'email'}
                                        focusBorderColor={'gold.500'} />
                                </FormControl>
                            </Stack>
                            <Text fontSize={'xs'} color={'text.muted'} marginTop={-2}>A phone number or email, so we can reply.</Text>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Topic</FormLabel>
                                <Select name={'subject'} value={form.subject} onChange={set} focusBorderColor={'gold.500'}>
                                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                                </Select>
                            </FormControl>
                            <FormControl isRequired>
                                <FormLabel fontSize={'sm'}>Message</FormLabel>
                                <Textarea name={'message'} rows={5} value={form.message} onChange={set} maxLength={2000} focusBorderColor={'gold.500'}
                                    placeholder={'What would you like to know? For custom pieces, include the size, wood and finish you have in mind.'} />
                                <FormHelperText fontSize={'xs'}>For order updates, have your order reference (KE-…) ready.</FormHelperText>
                            </FormControl>
                            {/* Hidden from people; bots that fill it in are ignored. */}
                            <Box position={'absolute'} left={'-10000px'} aria-hidden={'true'}>
                                <input name={'website'} tabIndex={-1} autoComplete={'off'} value={form.website} onChange={set} />
                            </Box>
                            {error && <Text color={'danger.text'} fontSize={'sm'} role={'alert'}>{error}</Text>}
                            <Button type={'submit'} isLoading={sending} loadingText={'Sending'} size={'lg'}
                                isDisabled={!form.phone.trim() && !form.email.trim()}>
                                Send message
                            </Button>
                        </Stack>}
                </Box>
            </Grid>
        </Box>
    )
}

// Built ahead of time and refreshed at most every minute (and right after admin edits).
// Also carries Google business details (schema.org), shown with search results for the shop.
export const getStaticProps = async () => {
    const { loadContent } = await import('../lib/settings')
    const content = await loadContent()
    const biz = contactLinks(content)
    return {
        props: {
            content,
            jsonLd: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FurnitureStore',
                name: 'Ka Elton Furniture',
                description: 'Handcrafted solid wood household furniture made in our own workshop, plus IKEA furniture assembly.',
                telephone: biz.phoneIntl,
                email: biz.email || undefined,
                address: { '@type': 'PostalAddress', streetAddress: biz.address, addressCountry: 'PH' },
                hasMap: biz.mapsLink,
                currenciesAccepted: 'PHP',
                sameAs: [biz.facebookUrl, biz.instagramUrl, biz.tiktokUrl].filter(Boolean)
            }).replace(/</g, '\\u003c')
        },
        revalidate: 60
    }
}

export default Contact
