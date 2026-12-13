// Admin dashboard: what needs attention, how the month is going, trends, the
// most wanted products, recent activity and CSV downloads.
import { Box, Button, Flex, Grid, HStack, Link, Spinner, Stack, Text, VStack } from '@chakra-ui/react'
import { ArrowClockwise, ChatCircleText, DownloadSimple, Package, Receipt, Storefront } from 'phosphor-react'
import { useEffect, useState } from 'react'

import DailyBars from './DailyBars'
import { api } from '../../utils/api'
import { CANCELLED, ORDER_STEPS, formatDate } from '../../utils/orderTracking'
import { peso } from '../../utils/productOptions'

const Tile = ({ icon, label, value, note, onClick, highlight }) => (
    <Box
        as={onClick ? 'button' : 'div'}
        onClick={onClick}
        textAlign={'left'}
        borderWidth={1}
        borderColor={highlight ? 'accent.solid' : 'border.default'}
        rounded={'md'}
        padding={4}
        _hover={onClick ? { boxShadow: 'md' } : undefined}
        transition={'box-shadow .2s'}>
        <HStack color={'text.secondary'} spacing={2} marginBottom={1}>
            {icon}
            <Text fontSize={'xs'} fontWeight={'medium'}>{label}</Text>
        </HStack>
        <Text fontSize={{ base: 'lg', sm: 'xl', md: '2xl' }} fontWeight={'bold'} lineHeight={1.2} overflowWrap={'anywhere'}>{value}</Text>
        {note && <Text fontSize={'xs'} color={'text.secondary'} marginTop={1}>{note}</Text>}
    </Box>
)

const Section = ({ title, children, action }) => (
    <Box borderWidth={1} rounded={'md'} padding={4}>
        <Flex justifyContent={'space-between'} alignItems={'center'} marginBottom={3}>
            <Text fontSize={'sm'} fontWeight={'semibold'}>{title}</Text>
            {action}
        </Flex>
        {children}
    </Box>
)

const TopList = ({ rows, unit, units = `${unit}s`, empty }) => (
    rows.length === 0
        ? <Text fontSize={'sm'} color={'text.muted'}>{empty}</Text>
        : <VStack as={'ol'} alignItems={'stretch'} spacing={2} listStyleType={'none'}>
            {rows.map((r, i) => (
                <Flex as={'li'} key={`${r.name}-${i}`} justifyContent={'space-between'} gap={3} fontSize={'sm'}>
                    {r.pid && r.category
                        ? <Link href={`/${r.category}/${r.pid}`} isExternal noOfLines={1}>{i + 1}. {r.name}</Link>
                        : <Text noOfLines={1}>{i + 1}. {r.name}</Text>}
                    <Text color={'text.secondary'} flexShrink={0}>{r.count} {r.count === 1 ? unit : units}</Text>
                </Flex>
            ))}
        </VStack>
)

const activityText = (a) => {
    if (a.kind === 'order') return <>New order <b>{a.ref}</b> from {a.who} · {peso(a.amount)}</>
    if (a.kind === 'status') {
        const step = ORDER_STEPS.find(s => s.status === a.status)
        return <>Order <b>{a.ref}</b> ({a.who}) → {a.status === CANCELLED ? 'Cancelled' : step?.label || a.status}</>
    }
    return <>Inquiry from {a.who} about <b>{a.product}</b>{a.amount ? ` · ${peso(a.amount)}` : ''}</>
}

// active: whether the Dashboard tab is showing. It reloads each time you come back to it,
// so changes made in the other tabs (e.g. confirming an order) show up.
const Dashboard = ({ onOpenTab, active = true }) => {
    const [stats, setStats] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const load = () => {
        setLoading(true)
        setError('')
        api('/api/admin/stats')
            .then(setStats)
            .catch(e => setError(e.message))
            .finally(() => setLoading(false))
    }
    useEffect(() => { if (active) load() }, [active])

    if (!stats) {
        return (
            <Flex justifyContent={'center'} paddingY={16}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const o = stats.orders.byStatus
    const iq = stats.inquiries.byStatus
    const newBulk = stats.bulk?.byStatus?.['New'] || 0
    const openOrders = (o['Pending'] || 0) + (o['In progress'] || 0) + (o['In transit'] || 0)
    const monthName = new Date().toLocaleDateString('en-PH', { month: 'long' })

    return (
        <VStack alignItems={'stretch'} spacing={5} paddingY={2}>
            <Flex justifyContent={'space-between'} alignItems={'center'} flexWrap={'wrap'} gap={2}>
                <Text fontSize={'sm'} color={'text.secondary'}>Overview · times in Philippine time</Text>
                <Button size={'sm'} variant={'ghost'} leftIcon={<ArrowClockwise size={14} />} onClick={load}
                    isLoading={loading} textTransform={'none'}>
                    Refresh
                </Button>
            </Flex>

            <Grid templateColumns={{ base: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={3}>
                <Tile icon={<Receipt size={16} />} label={'Orders to confirm'} value={o['Pending'] || 0}
                    note={`${openOrders} open order${openOrders === 1 ? '' : 's'} in total`}
                    highlight={(o['Pending'] || 0) > 0} onClick={() => onOpenTab('orders')} />
                <Tile icon={<ChatCircleText size={16} />} label={'New inquiries'} value={iq['New'] || 0}
                    note={newBulk ? `Plus ${newBulk} new bulk quote request${newBulk === 1 ? '' : 's'}` : 'Not yet replied to'}
                    highlight={(iq['New'] || 0) + newBulk > 0}
                    onClick={() => onOpenTab(!(iq['New'] || 0) && newBulk ? 'bulk' : 'inquiries')} />
                <Tile icon={<Package size={16} />} label={`Sales in ${monthName}`} value={peso(stats.orders.thisMonth.sales)}
                    note={`${stats.orders.thisMonth.orders} order${stats.orders.thisMonth.orders === 1 ? '' : 's'}, cancelled ones not counted`} />
                <Tile icon={<Storefront size={16} />} label={'Products in shop'} value={stats.products.total - stats.products.hidden}
                    note={stats.products.hidden ? `${stats.products.hidden} hidden` : 'None hidden'} onClick={() => onOpenTab('products')} />
            </Grid>

            <Section title={'Orders by stage'} action={
                <Button size={'xs'} variant={'ghost'} textTransform={'none'} onClick={() => onOpenTab('orders')}>Manage orders</Button>}>
                <Grid templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' }} gap={3}>
                    {[...ORDER_STEPS, { status: CANCELLED, label: 'Cancelled' }].map(s => (
                        <Box key={s.status} borderStartWidth={3} borderColor={s.status === CANCELLED ? 'gray.300' : 'accent.text'} paddingStart={3}>
                            <Text fontSize={'xl'} fontWeight={'bold'}>{o[s.status] || 0}</Text>
                            <Text fontSize={'xs'} color={'text.secondary'}>{s.label}</Text>
                        </Box>
                    ))}
                </Grid>
            </Section>

            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={3}>
                <DailyBars title={'Orders per day'} data={stats.daily} valueKey={'orders'} unit={'order'} />
                <DailyBars title={'Inquiries per day'} data={stats.daily} valueKey={'inquiries'} unit={'inquiry'} units={'inquiries'} />
            </Grid>

            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={3}>
                <Section title={'Most asked about (last 90 days)'}>
                    <TopList rows={stats.topAsked} unit={'inquiry'} units={'inquiries'} empty={'No inquiries yet.'} />
                </Section>
                <Section title={'Most ordered (last 90 days)'}>
                    <TopList rows={stats.topOrdered} unit={'piece'} empty={'No orders yet.'} />
                </Section>
            </Grid>

            <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={3}>
                <Section title={'Recent activity'}>
                    {stats.activity.length === 0
                        ? <Text fontSize={'sm'} color={'text.muted'}>Nothing yet. New orders, order updates and inquiries will show here.</Text>
                        : <VStack alignItems={'stretch'} spacing={2}>
                            {stats.activity.map((a, i) => (
                                <Flex key={i} gap={3} fontSize={'sm'} alignItems={'baseline'}>
                                    <Text color={'text.muted'} fontSize={'xs'} width={'110px'} flexShrink={0}>{formatDate(a.at, true)}</Text>
                                    <Text>{activityText(a)}</Text>
                                </Flex>
                            ))}
                        </VStack>}
                </Section>
                <Section title={'Download for spreadsheets'}>
                    <Stack spacing={2}>
                        <Button as={'a'} href={'/api/admin/export?type=orders'} download size={'sm'} variant={'outline'}
                            leftIcon={<DownloadSimple size={16} />} textTransform={'none'} justifyContent={'flex-start'}>
                            All orders (CSV)
                        </Button>
                        <Button as={'a'} href={'/api/admin/export?type=inquiries'} download size={'sm'} variant={'outline'}
                            leftIcon={<DownloadSimple size={16} />} textTransform={'none'} justifyContent={'flex-start'}>
                            All inquiries (CSV)
                        </Button>
                        <Text fontSize={'xs'} color={'text.secondary'}>Opens in Excel or Google Sheets. Includes customer contact details, so keep the files private.</Text>
                    </Stack>
                </Section>
            </Grid>
        </VStack>
    )
}

export default Dashboard
