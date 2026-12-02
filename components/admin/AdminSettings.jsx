// Admin "Settings" tab: the delivery fee (any amount, or free), with optional free
// delivery above an order amount and to chosen towns. Applies to new orders right away.
import {
    Box, Button, Checkbox, Flex, FormControl, FormHelperText, FormLabel, Input, InputGroup, InputLeftAddon,
    Radio, RadioGroup, Spinner, Stack, Text, Textarea, VStack
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import { api } from '../../utils/api'
import { cleanAreas, deliveryFee, deliveryPromo, feeLabel, refreshDelivery } from '../../utils/delivery'

const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(n || 0)}`

const AdminSettings = () => {
    const [saved, setSaved] = useState(null)
    const [error, setError] = useState('')
    const [mode, setMode] = useState('fee') // 'fee' | 'free'
    const [fee, setFee] = useState('')
    const [useFreeOver, setUseFreeOver] = useState(false)
    const [freeOver, setFreeOver] = useState('')
    const [areasText, setAreasText] = useState('')
    const [saving, setSaving] = useState(false)

    const fill = (d) => {
        setSaved(d)
        setMode(d.fee === 0 ? 'free' : 'fee')
        setFee(d.fee === 0 ? '' : String(d.fee))
        setUseFreeOver(!!d.freeOver)
        setFreeOver(d.freeOver ? String(d.freeOver) : '')
        setAreasText((d.freeAreas || []).join(', '))
    }

    const load = () => {
        setError('')
        api('/api/admin/settings').then(({ delivery }) => fill(delivery)).catch(e => setError(e.message))
    }
    useEffect(load, [])

    const draft = mode === 'free'
        ? { fee: 0, freeOver: null, freeAreas: [] }
        : { fee: Number(fee), freeOver: useFreeOver ? Number(freeOver) : null, freeAreas: cleanAreas(areasText) }
    const feeInvalid = mode === 'fee' && (fee === '' || !(Number(fee) >= 0))
    const freeOverInvalid = mode === 'fee' && useFreeOver && !(Number(freeOver) > 0)
    const changed = saved && (draft.fee !== saved.fee || (draft.freeOver || null) !== (saved.freeOver || null) ||
        JSON.stringify(draft.freeAreas) !== JSON.stringify(saved.freeAreas || []))

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        try {
            const { delivery } = await api('/api/admin/settings', { method: 'PATCH', body: { delivery: draft } })
            fill(delivery)
            refreshDelivery()
            toast.info('Delivery settings saved')
        } catch (err) {
            toast.error(err.message)
        } finally {
            setSaving(false)
        }
    }

    if (!saved) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const promo = !feeInvalid && !freeOverInvalid ? deliveryPromo(draft) : null
    const example = (subtotal, town = '') =>
        `${peso(subtotal)} order${town ? ` to ${town}` : ''} → delivery ${feeLabel(deliveryFee(subtotal, draft, town))}`

    return (
        <VStack as={'form'} onSubmit={save} alignItems={'stretch'} spacing={5} paddingY={2} maxWidth={'2xl'}>
            <Box borderWidth={1} rounded={'md'} padding={{ base: 4, md: 6 }}>
                <Text fontWeight={'semibold'}>Delivery fee</Text>
                <Text fontSize={'sm'} color={'text.secondary'} marginBottom={4}>
                    Added to each order’s total at checkout. Changes apply to new orders right away; orders already placed keep their fee.
                </Text>

                <RadioGroup value={mode} onChange={setMode}>
                    <Stack spacing={3}>
                        <Radio value={'fee'}>Charge a delivery fee</Radio>
                        {mode === 'fee' &&
                            <VStack alignItems={'stretch'} spacing={4} paddingStart={6}>
                                <FormControl isInvalid={feeInvalid} maxWidth={'xs'}>
                                    <FormLabel fontSize={'sm'}>Fee per order</FormLabel>
                                    <InputGroup>
                                        <InputLeftAddon>₱</InputLeftAddon>
                                        <Input type={'number'} inputMode={'numeric'} min={0} step={1} value={fee}
                                            onChange={e => setFee(e.target.value)} />
                                    </InputGroup>
                                </FormControl>
                                <Box>
                                    <Checkbox isChecked={useFreeOver} onChange={e => setUseFreeOver(e.target.checked)}>
                                        Free delivery for bigger orders
                                    </Checkbox>
                                    {useFreeOver &&
                                        <FormControl isInvalid={freeOverInvalid} maxWidth={'xs'} marginTop={2} paddingStart={6}>
                                            <FormLabel fontSize={'sm'}>When the items total at least</FormLabel>
                                            <InputGroup>
                                                <InputLeftAddon>₱</InputLeftAddon>
                                                <Input type={'number'} inputMode={'numeric'} min={1} step={1} value={freeOver}
                                                    onChange={e => setFreeOver(e.target.value)} />
                                            </InputGroup>
                                            <FormHelperText fontSize={'xs'}>The cart tells customers how much more they need to add.</FormHelperText>
                                        </FormControl>}
                                </Box>
                                <FormControl>
                                    <FormLabel fontSize={'sm'}>Free delivery to these towns</FormLabel>
                                    <Textarea rows={2} value={areasText} onChange={e => setAreasText(e.target.value)}
                                        placeholder={'e.g. Ronda, Barili, Moalboal'} />
                                    <FormHelperText fontSize={'xs'}>
                                        Separate towns with commas. When a customer types one of these as their City / town at
                                        checkout, delivery is free. Leave empty for none.
                                        {draft.freeAreas.length > 0 && ` ${draft.freeAreas.length} town${draft.freeAreas.length === 1 ? '' : 's'}: ${draft.freeAreas.join(' · ')}`}
                                    </FormHelperText>
                                </FormControl>
                            </VStack>}
                        <Radio value={'free'}>Free delivery on every order</Radio>
                    </Stack>
                </RadioGroup>
            </Box>

            {!feeInvalid && !freeOverInvalid &&
                <Box bg={'bg.subtle'} rounded={'md'} padding={4} fontSize={'sm'}>
                    <Text fontWeight={'semibold'} marginBottom={1}>What customers will see</Text>
                    <Text color={'text.body'}>{example(15000)}</Text>
                    {draft.freeAreas.length > 0 && <Text color={'text.body'}>{example(15000, draft.freeAreas[0])}</Text>}
                    {draft.freeOver && <Text color={'text.body'}>{example(draft.freeOver)}</Text>}
                    <Text color={'text.secondary'} marginTop={2}>
                        {promo ? `Pop-up on the site: “${promo.text}”` : 'No free-delivery pop-up (every order pays the fee).'}
                    </Text>
                </Box>}

            <Flex gap={3}>
                <Button type={'submit'} isLoading={saving} isDisabled={!changed || feeInvalid || freeOverInvalid} textTransform={'none'}>
                    Save delivery settings
                </Button>
                {changed && <Button variant={'ghost'} textTransform={'none'} onClick={() => fill(saved)}>Undo changes</Button>}
            </Flex>
        </VStack>
    )
}

export default AdminSettings
