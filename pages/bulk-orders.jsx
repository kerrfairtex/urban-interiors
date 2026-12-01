// /bulk-orders: businesses (resorts, offices, schools, developers...) list the pieces and
// quantities they need and get a quote. Requests land in admin "Bulk quotes".
import {
    Box, Button, Flex, FormControl, FormHelperText, FormLabel, Grid, HStack, Icon, IconButton, Input, Select,
    SimpleGrid, Stack, Text, Textarea, VStack
} from '@chakra-ui/react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Buildings, CheckCircle, Handshake, Plus, Ruler, Trash, Truck } from 'phosphor-react'
import { useEffect, useMemo, useState } from 'react'

import Meta from '../components/meta/Meta'
import { api } from '../utils/api'
import { BUSINESS_TYPES, MAX_BULK_ITEMS } from '../utils/bulk'
import { contactLinks, useContent } from '../utils/content'

const CUSTOM = 'custom'
const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(n || 0)}`
const newItem = (productId = '') => ({ key: Math.random().toString(36).slice(2), productId, name: '', quantity: '10', notes: '' })

const POINTS = [
    { icon: Buildings, title: 'For businesses', text: 'Resorts, restaurants, offices, schools, churches, condos and contractors.' },
    { icon: Ruler, title: 'Made to your specs', text: 'Same design in many pieces, or your own size, wood and finish.' },
    { icon: Handshake, title: 'Volume pricing', text: 'We quote the whole order together, with a price for the quantity.' },
    { icon: Truck, title: 'Delivered', text: 'We plan production and delivery around your opening or move-in date.' }
]

const BulkOrders = ({ catalog = [] }) => {
    const router = useRouter()
    const biz = contactLinks(useContent())
    const [items, setItems] = useState([newItem()])
    const [form, setForm] = useState({ name: '', company: '', businessType: '', phone: '', email: '', city: '', neededBy: '', budget: '', notes: '', website: '' })
    const [sending, setSending] = useState(false)
    const [error, setError] = useState('')
    const [sentRef, setSentRef] = useState('')
    const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    const setItem = (key, patch) => setItems(list => list.map(i => (i.key === key ? { ...i, ...patch } : i)))

    const byId = useMemo(() => Object.fromEntries(catalog.map(p => [p.id, p])), [catalog])
    const groups = useMemo(() => {
        const out = []
        for (const p of catalog) {
            let g = out.find(x => x.title === p.categoryTitle)
            if (!g) out.push(g = { title: p.categoryTitle, products: [] })
            g.products.push(p)
        }
        return out
    }, [catalog])

    // "Request a bulk quote" on a product page opens this page with that product filled in.
    useEffect(() => {
        const id = router.isReady && router.query.product
        if (id && byId[id]) setItems([newItem(String(id))])
    }, [router.isReady, router.query.product, byId])

    const estimate = items.reduce((sum, i) => sum + (byId[i.productId]?.price || 0) * (Number(i.quantity) || 0), 0)
    const pieces = items.reduce((n, i) => n + (Number(i.quantity) || 0), 0)

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setSending(true)
        try {
            const body = {
                ...form,
                items: items.map(i => (i.productId === CUSTOM || !i.productId
                    ? { name: i.name, quantity: i.quantity, notes: i.notes }
                    : { productId: i.productId, quantity: i.quantity, notes: i.notes }))
            }
            const { ref } = await api('/api/bulk-requests', { method: 'POST', body })
            setSentRef(ref || 'sent')
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } catch (err) {
            setError(err.message)
        } finally {
            setSending(false)
        }
    }

    return (
        <Box as={'section'} bg={'bg.subtle'} minHeight={'70vh'} paddingX={{ base: 5, md: 10, lg: 16 }} paddingY={{ base: 10, md: 14 }}>
            <Meta title={'Bulk & business orders | Ka Elton Furniture'}
                description={'Get a quote for furniture in quantity: beds, tables, chairs, cabinets and doors for resorts, offices, schools and developers, made in Ronda, Cebu.'} />

            <Text color={'accent.text'} fontSize={'xs'} fontWeight={'bold'} letterSpacing={'0.2em'} textTransform={'uppercase'}>
                Bulk & business orders
            </Text>
            <Text as={'h1'} color={'text.primary'} fontSize={{ base: '3xl', md: '5xl' }} fontWeight={'semibold'} letterSpacing={'-0.04em'} marginTop={2}>
                Furnish a whole place
            </Text>
            <Text color={'text.secondary'} fontSize={{ base: 'sm', md: 'md' }} marginTop={3} maxWidth={'2xl'}>
                Need ten beds for a resort, tables and chairs for a restaurant, or doors for a building? Tell us what
                you need and we’ll send you a quote for the whole order.
            </Text>

            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={4} marginTop={8}>
                {POINTS.map(p => (
                    <HStack key={p.title} alignItems={'start'} spacing={3} bg={'bg.surface'} borderWidth={1} rounded={'lg'} padding={4}>
                        <Flex boxSize={10} rounded={'full'} bg={'accent.subtle'} color={'accent.text'} alignItems={'center'} justifyContent={'center'} flexShrink={0}>
                            <Icon as={p.icon} boxSize={5} weight={'duotone'} />
                        </Flex>
                        <Box>
                            <Text fontWeight={'semibold'} fontSize={'sm'}>{p.title}</Text>
                            <Text fontSize={'xs'} color={'text.secondary'}>{p.text}</Text>
                        </Box>
                    </HStack>
                ))}
            </SimpleGrid>

            {sentRef
                ? <VStack spacing={3} marginTop={10} bg={'bg.surface'} borderWidth={1} rounded={'lg'} paddingY={12} paddingX={6} textAlign={'center'}>
                    <Icon as={CheckCircle} boxSize={12} color={'green.500'} weight={'fill'} />
                    <Text fontWeight={'semibold'} fontSize={'lg'}>Request sent. Salamat!</Text>
                    {sentRef !== 'sent' && <Text fontSize={'sm'}>Your request number: <b>{sentRef}</b></Text>}
                    <Text fontSize={'sm'} color={'text.secondary'} maxWidth={'md'}>
                        We’ll review it and send your quote by phone or email. If you have plans, photos or a floor layout,
                        send them through <a href={biz.messengerLink} target={'_blank'} rel={'noreferrer'}><u>Messenger</u></a> with your request number.
                    </Text>
                    <HStack paddingTop={2}>
                        <Link href={'/products'}><Button variant={'outline'} textTransform={'none'}>Browse the shop</Button></Link>
                        <Button variant={'ghost'} textTransform={'none'} onClick={() => { setSentRef(''); setItems([newItem()]) }}>New request</Button>
                    </HStack>
                </VStack>

                : <Grid as={'form'} onSubmit={submit} templateColumns={{ base: '1fr', lg: '1.4fr 1fr' }} gap={{ base: 6, lg: 10 }} marginTop={10} alignItems={'start'}>
                    <Box bg={'bg.surface'} borderWidth={1} rounded={'lg'} padding={{ base: 4, md: 6 }}>
                        <Text fontWeight={'semibold'} fontSize={'lg'}>What do you need?</Text>
                        <Text fontSize={'sm'} color={'text.secondary'} marginBottom={4}>
                            Pick from our designs or describe your own piece. Add size, wood or finish in the notes.
                        </Text>
                        <VStack alignItems={'stretch'} spacing={4}>
                            {items.map((item, n) => {
                                const p = byId[item.productId]
                                return (
                                    <Box key={item.key} borderWidth={1} rounded={'md'} padding={3} bg={'bg.subtle'}>
                                        <HStack alignItems={'end'} spacing={3}>
                                            <FormControl isRequired flex={1}>
                                                <FormLabel fontSize={'xs'}>Item {n + 1}</FormLabel>
                                                <Select size={'sm'} bg={'bg.surface'} value={item.productId} placeholder={'Choose a piece'}
                                                    onChange={e => setItem(item.key, { productId: e.target.value })}>
                                                    {groups.map(g => (
                                                        <optgroup key={g.title} label={g.title}>
                                                            {g.products.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                                                        </optgroup>
                                                    ))}
                                                    <option value={CUSTOM}>Something else (describe it)</option>
                                                </Select>
                                            </FormControl>
                                            <FormControl isRequired width={'90px'} flexShrink={0}>
                                                <FormLabel fontSize={'xs'}>Quantity</FormLabel>
                                                <Input size={'sm'} bg={'bg.surface'} type={'number'} inputMode={'numeric'} min={1} max={10000} value={item.quantity}
                                                    onChange={e => setItem(item.key, { quantity: e.target.value })} />
                                            </FormControl>
                                            <IconButton size={'sm'} variant={'ghost'} aria-label={`Remove item ${n + 1}`} icon={<Trash size={16} />}
                                                isDisabled={items.length === 1} onClick={() => setItems(list => list.filter(i => i.key !== item.key))} />
                                        </HStack>
                                        {item.productId === CUSTOM &&
                                            <FormControl isRequired marginTop={2}>
                                                <Input size={'sm'} bg={'bg.surface'} placeholder={'e.g. Bunk bed, solid wood, single size'} maxLength={150}
                                                    aria-label={'Describe the piece'} value={item.name} onChange={e => setItem(item.key, { name: e.target.value })} />
                                            </FormControl>}
                                        <Input size={'sm'} bg={'bg.surface'} marginTop={2} maxLength={300} aria-label={'Notes for this item'}
                                            placeholder={'Notes: size, wood, stain, finish… (optional)'}
                                            value={item.notes} onChange={e => setItem(item.key, { notes: e.target.value })} />
                                        {p &&
                                            <Text fontSize={'xs'} color={'text.secondary'} marginTop={2}>
                                                Shop price from {peso(p.price)} each ·{' '}
                                                <a href={`/${p.category}/${p.id}`} target={'_blank'} rel={'noreferrer'}><u>view piece</u></a>
                                            </Text>}
                                    </Box>
                                )
                            })}
                        </VStack>
                        <Button marginTop={4} size={'sm'} variant={'outline'} leftIcon={<Plus size={16} />} textTransform={'none'}
                            isDisabled={items.length >= MAX_BULK_ITEMS} onClick={() => setItems(list => [...list, newItem()])}>
                            Add another item
                        </Button>
                        <Box marginTop={5} borderTopWidth={1} paddingTop={4} fontSize={'sm'}>
                            <Flex justifyContent={'space-between'}><Text>Pieces</Text><Text fontWeight={'semibold'}>{pieces}</Text></Flex>
                            {estimate > 0 &&
                                <Flex justifyContent={'space-between'}>
                                    <Text>At shop prices</Text><Text fontWeight={'semibold'}>{peso(estimate)}</Text>
                                </Flex>}
                            <Text fontSize={'xs'} color={'text.muted'} marginTop={1}>
                                Your quote is priced for the quantity and may differ from shop prices. Delivery is included in the quote.
                            </Text>
                        </Box>
                    </Box>

                    <Stack bg={'bg.surface'} borderWidth={1} rounded={'lg'} padding={{ base: 4, md: 6 }} spacing={4}>
                        <Text fontWeight={'semibold'} fontSize={'lg'}>Your details</Text>
                        <FormControl isRequired>
                            <FormLabel fontSize={'sm'}>Your name</FormLabel>
                            <Input name={'name'} value={form.name} onChange={set} maxLength={100} autoComplete={'name'} />
                        </FormControl>
                        <FormControl>
                            <FormLabel fontSize={'sm'}>Company or project</FormLabel>
                            <Input name={'company'} value={form.company} onChange={set} maxLength={150} autoComplete={'organization'} />
                        </FormControl>
                        <FormControl>
                            <FormLabel fontSize={'sm'}>Type of business</FormLabel>
                            <Select name={'businessType'} value={form.businessType} onChange={set} placeholder={'Choose one'}>
                                {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                            </Select>
                        </FormControl>
                        <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Phone</FormLabel>
                                <Input name={'phone'} type={'tel'} value={form.phone} onChange={set} maxLength={40} autoComplete={'tel'} />
                            </FormControl>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Email</FormLabel>
                                <Input name={'email'} type={'email'} value={form.email} onChange={set} maxLength={200} autoComplete={'email'} />
                            </FormControl>
                        </Stack>
                        <Text fontSize={'xs'} color={'text.muted'} marginTop={-2}>A phone number or email, so we can send your quote.</Text>
                        <FormControl>
                            <FormLabel fontSize={'sm'}>Delivery city or town</FormLabel>
                            <Input name={'city'} value={form.city} onChange={set} maxLength={120} placeholder={'e.g. Moalboal, Cebu'} />
                        </FormControl>
                        <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Needed by</FormLabel>
                                <Input name={'neededBy'} type={'date'} value={form.neededBy} onChange={set} />
                            </FormControl>
                            <FormControl>
                                <FormLabel fontSize={'sm'}>Budget (optional)</FormLabel>
                                <Input name={'budget'} value={form.budget} onChange={set} maxLength={120} placeholder={'e.g. ₱300,000'} />
                            </FormControl>
                        </Stack>
                        <FormControl>
                            <FormLabel fontSize={'sm'}>Anything else?</FormLabel>
                            <Textarea name={'notes'} rows={4} value={form.notes} onChange={set} maxLength={3000}
                                placeholder={'Project details, room count, timeline, or questions.'} />
                            <FormHelperText fontSize={'xs'}>Have plans or photos? Send them on Messenger after you submit.</FormHelperText>
                        </FormControl>
                        {/* Hidden from people; bots that fill it in are ignored. */}
                        <Box position={'absolute'} left={'-10000px'} aria-hidden={'true'}>
                            <input name={'website'} tabIndex={-1} autoComplete={'off'} value={form.website} onChange={set} />
                        </Box>
                        {error && <Text color={'danger.text'} fontSize={'sm'} role={'alert'}>{error}</Text>}
                        <Button type={'submit'} size={'lg'} isLoading={sending} loadingText={'Sending'}
                            isDisabled={!form.phone.trim() && !form.email.trim()}>
                            Request a quote
                        </Button>
                        <Text fontSize={'xs'} color={'text.muted'} textAlign={'center'}>
                            Prefer to talk? Call {biz.phone}.
                        </Text>
                    </Stack>
                </Grid>}
        </Box>
    )
}

// The catalog for the item picker: visible products, in shop category order.
export const getServerSideProps = async ({ res }) => {
    try {
        const { db, toProduct } = await import('../lib/db')
        const { startingPrice } = await import('../utils/productOptions')
        const { getContent } = await import('../lib/settings')
        const sql = await db()
        const content = await getContent(sql)
        const rows = await sql`SELECT p.*, c.title AS category_title FROM products p
            JOIN categories c ON c.slug = p.category
            WHERE NOT p.hidden ORDER BY c.position, p.product_name`
        res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600')
        return {
            props: {
                content,
                catalog: rows.map(r => {
                    const p = toProduct(r)
                    return { id: p.pid, name: p.productName, category: p.category, categoryTitle: r.category_title, price: startingPrice(p) }
                })
            }
        }
    } catch (e) {
        console.error(e)
        return { props: { catalog: [] } }
    }
}

export default BulkOrders
