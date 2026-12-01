// Admin "Bulk quotes" tab: business quote requests from /bulk-orders. Record the price
// you quoted, a private note, and whether the deal was won or lost.
import {
    Badge, Box, Button, Flex, HStack, Input, InputGroup, InputLeftAddon, Link, Select, Spinner, Stack, Text, Textarea, VStack
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import { api } from '../../utils/api'
import { BULK_STATUS_COLORS, BULK_STATUSES } from '../../utils/bulk'
import { formatDate } from '../../utils/orderTracking'

const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(n || 0)}`

const RequestCard = ({ r, onSaved }) => {
    const [quote, setQuote] = useState(r.quote ?? '')
    const [note, setNote] = useState(r.adminNote)
    const [saving, setSaving] = useState(false)
    const pieces = r.items.reduce((n, i) => n + i.quantity, 0)
    const dirty = String(quote) !== String(r.quote ?? '') || note !== r.adminNote

    const save = async (patch) => {
        setSaving(true)
        try {
            const { request } = await api('/api/admin/bulk-requests', { method: 'PATCH', body: { id: r.id, ...patch } })
            onSaved(request)
            toast.info('Saved')
        } catch (e) {
            toast.error(e.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <Box borderWidth={1} rounded={'md'} padding={4}>
            <Flex justifyContent={'space-between'} alignItems={'start'} gap={3} flexWrap={'wrap'}>
                <Box>
                    <HStack spacing={2}>
                        <Text fontWeight={'semibold'}>{r.company || r.name}</Text>
                        <Badge colorScheme={BULK_STATUS_COLORS[r.status] || 'gray'}>{r.status}</Badge>
                    </HStack>
                    <Text fontSize={'xs'} color={'text.secondary'}>
                        {r.ref} · {formatDate(r.createdAt, true)}{r.businessType ? ` · ${r.businessType}` : ''}
                    </Text>
                </Box>
                <Box textAlign={'right'} fontSize={'sm'}>
                    <Text fontWeight={'semibold'}>{pieces} piece{pieces === 1 ? '' : 's'}</Text>
                    {r.estimate > 0 && <Text fontSize={'xs'} color={'text.secondary'}>Shop prices: {peso(r.estimate)}</Text>}
                </Box>
            </Flex>

            <Text fontSize={'sm'} marginTop={3}>
                <b>{r.name}</b>
                {r.phone && <> · <Link href={`tel:${r.phone}`} color={'accent.text'}>{r.phone}</Link></>}
                {r.email && <> · <Link href={`mailto:${r.email}?subject=${encodeURIComponent(`Your quote ${r.ref} from Ka Elton Furniture`)}`} color={'accent.text'}>{r.email}</Link></>}
            </Text>
            <Text fontSize={'xs'} color={'text.secondary'}>
                {[r.city && `Deliver to ${r.city}`, r.neededBy && `Needed by ${formatDate(r.neededBy)}`, r.budget && `Budget ${r.budget}`].filter(Boolean).join(' · ')}
            </Text>

            <Box as={'ul'} listStyleType={'none'} marginTop={3} fontSize={'sm'} borderTopWidth={1} paddingTop={2}>
                {r.items.map((i, n) => (
                    <Flex as={'li'} key={n} justifyContent={'space-between'} gap={3} paddingY={1}>
                        <Box>
                            <Text>
                                <b>{i.quantity} ×</b>{' '}
                                {i.productId
                                    ? <Link href={`/${i.category}/${i.productId}`} isExternal textDecoration={'underline'}>{i.name}</Link>
                                    : <>{i.name} <Badge fontSize={'2xs'}>Custom</Badge></>}
                            </Text>
                            {i.notes && <Text fontSize={'xs'} color={'text.secondary'}>{i.notes}</Text>}
                        </Box>
                        {i.unitPrice > 0 && <Text fontSize={'xs'} color={'text.secondary'} whiteSpace={'nowrap'}>from {peso(i.unitPrice)} ea</Text>}
                    </Flex>
                ))}
            </Box>
            {r.notes && <Text fontSize={'sm'} whiteSpace={'pre-wrap'} marginTop={2} borderStartWidth={3} borderColor={'border.strong'} paddingStart={3}>{r.notes}</Text>}

            <Stack direction={{ base: 'column', md: 'row' }} spacing={3} marginTop={4} alignItems={{ md: 'end' }}>
                <Box flexShrink={0}>
                    <Text fontSize={'xs'} color={'text.secondary'} marginBottom={1}>Your quote</Text>
                    <InputGroup size={'sm'} width={'170px'}>
                        <InputLeftAddon>₱</InputLeftAddon>
                        <Input type={'number'} min={0} value={quote} onChange={e => setQuote(e.target.value)} aria-label={'Quoted price'} />
                    </InputGroup>
                </Box>
                <Box flex={1}>
                    <Text fontSize={'xs'} color={'text.secondary'} marginBottom={1}>Private note (only admins see this)</Text>
                    <Textarea size={'sm'} rows={1} value={note} maxLength={2000} onChange={e => setNote(e.target.value)} aria-label={'Private note'} />
                </Box>
                <Button size={'sm'} isLoading={saving} isDisabled={!dirty} textTransform={'none'} flexShrink={0}
                    onClick={() => save({ quote: quote === '' ? null : quote, adminNote: note, ...(r.status === 'New' && quote !== '' ? { status: 'Quoted' } : {}) })}>
                    Save
                </Button>
            </Stack>
            <HStack marginTop={3} spacing={2} flexWrap={'wrap'}>
                <Text fontSize={'xs'} color={'text.secondary'}>Status:</Text>
                {BULK_STATUSES.map(s => (
                    <Button key={s} size={'xs'} variant={r.status === s ? 'solid' : 'ghost'} borderWidth={1} textTransform={'none'}
                        isDisabled={saving} onClick={() => r.status !== s && save({ status: s })}>{s}</Button>
                ))}
            </HStack>
        </Box>
    )
}

const AdminBulk = () => {
    const [requests, setRequests] = useState(null)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')

    const load = () => {
        setError('')
        api('/api/admin/bulk-requests').then(({ requests }) => setRequests(requests)).catch(e => setError(e.message))
    }
    useEffect(load, [])

    if (!requests) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const shown = status ? requests.filter(r => r.status === status) : requests
    const count = (s) => requests.filter(r => r.status === s).length

    return (
        <VStack alignItems={'stretch'} spacing={4} paddingY={2}>
            <Flex justifyContent={'space-between'} alignItems={'center'} gap={3} flexWrap={'wrap'}>
                <Text fontSize={'sm'} color={'text.secondary'}>
                    Requests from the <a href={'/bulk-orders'} target={'_blank'} rel={'noreferrer'}><u>Bulk orders page</u></a>.
                    Saving a quote marks a new request as Quoted.
                </Text>
                <Select size={'sm'} width={'200px'} value={status} onChange={e => setStatus(e.target.value)} aria-label={'Filter by status'}>
                    <option value={''}>All ({requests.length})</option>
                    {BULK_STATUSES.map(s => <option key={s} value={s}>{s} ({count(s)})</option>)}
                </Select>
            </Flex>
            {shown.map(r => (
                <RequestCard key={r.id} r={r} onSaved={(u) => setRequests(list => list.map(x => (x.id === u.id ? u : x)))} />
            ))}
            {!shown.length && <Text padding={6} textAlign={'center'} color={'text.secondary'} fontSize={'sm'}>No bulk requests yet.</Text>}
        </VStack>
    )
}

export default AdminBulk
