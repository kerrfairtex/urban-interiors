// Admin "Customers" tab: everyone with an account, their orders and spend, and staff
// (admin) access. Giving or removing admin access asks for your own password.
import {
    Badge, Box, Button, Flex, FormControl, FormHelperText, FormLabel, HStack, Input, InputGroup, InputLeftElement, Link,
    Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, SimpleGrid, Spinner,
    Stack, Text, VStack
} from '@chakra-ui/react'
import { MagnifyingGlass, ShieldCheck, UserPlus } from 'phosphor-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'

import { api } from '../../utils/api'
import { formatDate } from '../../utils/orderTracking'

const peso = (n) => `₱${new Intl.NumberFormat('en-PH').format(Math.round(n || 0))}`

// Asks for the admin's own password before a change to who is an admin.
const ConfirmWithPassword = ({ action, onClose, onDone }) => {
    const [password, setPassword] = useState('')
    const [form, setForm] = useState({ fullname: '', email: '', password: '' })
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [link, setLink] = useState('')
    const creating = action?.type === 'create'
    const resetting = action?.type === 'reset'

    useEffect(() => { setPassword(''); setError(''); setLink(''); setForm({ fullname: '', email: '', password: '' }) }, [action])

    const submit = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        try {
            if (resetting) {
                const r = await api('/api/admin/customers', { method: 'POST', body: { action: 'resetLink', id: action.customer.id, currentPassword: password } })
                setLink(r.link)
                return
            }
            const { customers } = creating
                ? await api('/api/admin/customers', { method: 'POST', body: { ...form, currentPassword: password } })
                : await api('/api/admin/customers', { method: 'PATCH', body: { id: action.customer.id, isAdmin: action.makeAdmin, currentPassword: password } })
            onDone(customers, creating
                ? `${form.fullname} can now sign in at /admin`
                : action.makeAdmin ? `${action.customer.fullname} is now an admin` : `${action.customer.fullname} is no longer an admin`)
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    if (link) {
        return (
            <Modal isOpen onClose={onClose} size={'md'}>
                <ModalOverlay />
                <ModalContent marginX={4}>
                    <ModalHeader fontSize={'lg'}>Reset link for {action.customer.fullname}</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack alignItems={'stretch'} spacing={3}>
                            <Text fontSize={'sm'}>
                                Send this link to {action.customer.fullname} (Messenger, SMS or email). It lets them choose a new
                                password, works once, and expires in 1 hour. Don’t share it with anyone else.
                            </Text>
                            <Input size={'sm'} value={link} isReadOnly onFocus={e => e.target.select()} fontFamily={'mono'} fontSize={'xs'} />
                        </VStack>
                    </ModalBody>
                    <ModalFooter gap={2}>
                        <Button variant={'ghost'} textTransform={'none'} onClick={onClose}>Done</Button>
                        <Button textTransform={'none'} onClick={() => navigator.clipboard?.writeText(link)
                            .then(() => toast.info('Link copied'), () => toast.error('Copy failed. Select the link and copy it.'))}>
                            Copy link
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        )
    }

    const title = resetting ? 'Make a password reset link?' : creating ? 'Add a staff account' : action?.makeAdmin ? 'Make this person an admin?' : 'Remove admin access?'

    return (
        <Modal isOpen={!!action} onClose={onClose} size={'md'}>
            <ModalOverlay />
            <ModalContent as={'form'} onSubmit={submit} marginX={4}>
                <ModalHeader fontSize={'lg'}>{title}</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack alignItems={'stretch'} spacing={4}>
                        {creating
                            ? <>
                                <Text fontSize={'sm'} color={'text.secondary'}>
                                    Staff accounts have full admin access: products, orders, customers and settings.
                                    Give them the email and password below; they sign in at /admin.
                                </Text>
                                <FormControl isRequired>
                                    <FormLabel fontSize={'sm'}>Full name</FormLabel>
                                    <Input value={form.fullname} onChange={e => setForm(f => ({ ...f, fullname: e.target.value }))} />
                                </FormControl>
                                <FormControl isRequired>
                                    <FormLabel fontSize={'sm'}>Email</FormLabel>
                                    <Input type={'email'} autoComplete={'off'} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                                </FormControl>
                                <FormControl isRequired>
                                    <FormLabel fontSize={'sm'}>Their password</FormLabel>
                                    <Input type={'text'} autoComplete={'new-password'} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                                    <FormHelperText fontSize={'xs'}>At least 8 characters.</FormHelperText>
                                </FormControl>
                            </>
                            : resetting
                            ? <Text fontSize={'sm'}>
                                For when <b>{action.customer.fullname}</b> ({action.customer.email}) can’t sign in and the reset
                                email doesn’t reach them. You’ll get a one-time link to send them yourself. Their current
                                password keeps working until they use it.
                            </Text>
                            : <Text fontSize={'sm'}>
                                <b>{action?.customer.fullname}</b> ({action?.customer.email})
                                {action?.makeAdmin
                                    ? ' will get full admin access: products, orders, customers and settings.'
                                    : ' will become a normal customer account and lose access to admin.'}
                            </Text>}
                        <FormControl isRequired borderTopWidth={1} paddingTop={4}>
                            <FormLabel fontSize={'sm'}>Your password, to confirm</FormLabel>
                            <Input type={'password'} autoComplete={'current-password'} value={password} onChange={e => setPassword(e.target.value)} />
                        </FormControl>
                        {error && <Text fontSize={'sm'} color={'danger.text'}>{error}</Text>}
                    </VStack>
                </ModalBody>
                <ModalFooter gap={2}>
                    <Button variant={'ghost'} textTransform={'none'} onClick={onClose}>Cancel</Button>
                    <Button type={'submit'} isLoading={saving} isDisabled={!password} textTransform={'none'}
                        colorScheme={action?.type === 'role' && !action.makeAdmin ? 'red' : undefined}>
                        {resetting ? 'Make link' : creating ? 'Create staff account' : action?.makeAdmin ? 'Make admin' : 'Remove admin access'}
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

const AdminCustomers = () => {
    const [customers, setCustomers] = useState(null)
    const [me, setMe] = useState(null)
    const [error, setError] = useState('')
    const [query, setQuery] = useState('')
    const [show, setShow] = useState('all')
    const [action, setAction] = useState(null)

    const load = () => {
        setError('')
        api('/api/admin/customers').then(r => { setCustomers(r.customers); setMe(r.me) }).catch(e => setError(e.message))
    }
    useEffect(load, [])

    const shown = useMemo(() => {
        if (!customers) return []
        const q = query.trim().toLowerCase()
        return customers.filter(c =>
            (show === 'all' || (show === 'staff' ? c.isAdmin : show === 'buyers' ? c.orders > 0 : c.activeOrders > 0)) &&
            (!q || [c.fullname, c.email, c.phone, c.city].some(v => String(v || '').toLowerCase().includes(q))))
    }, [customers, query, show])

    if (!customers) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const staff = customers.filter(c => c.isAdmin).length
    const buyers = customers.filter(c => c.orders > 0).length

    return (
        <VStack alignItems={'stretch'} spacing={4} paddingY={2}>
            <SimpleGrid columns={{ base: 3 }} spacing={3}>
                {[['Accounts', customers.length], ['Have ordered', buyers], ['Staff (admins)', staff]].map(([label, n]) => (
                    <Box key={label} borderWidth={1} rounded={'md'} padding={3}>
                        <Text fontSize={'2xl'} fontWeight={'bold'}>{n}</Text>
                        <Text fontSize={'xs'} color={'text.secondary'}>{label}</Text>
                    </Box>
                ))}
            </SimpleGrid>

            <Stack direction={{ base: 'column', md: 'row' }} spacing={3}>
                <InputGroup size={'sm'}>
                    <InputLeftElement pointerEvents={'none'}><MagnifyingGlass size={16} /></InputLeftElement>
                    <Input placeholder={'Search name, email, phone or city'} value={query} onChange={e => setQuery(e.target.value)} aria-label={'Search customers'} />
                </InputGroup>
                <Select size={'sm'} width={{ md: '220px' }} flexShrink={0} value={show} onChange={e => setShow(e.target.value)} aria-label={'Show'}>
                    <option value={'all'}>Everyone ({customers.length})</option>
                    <option value={'buyers'}>Have ordered ({buyers})</option>
                    <option value={'active'}>With an open order</option>
                    <option value={'staff'}>Staff ({staff})</option>
                </Select>
                <Button size={'sm'} leftIcon={<UserPlus size={16} />} textTransform={'none'} flexShrink={0}
                    onClick={() => setAction({ type: 'create' })}>
                    Add staff account
                </Button>
            </Stack>

            {shown.map(c => (
                <Flex key={c.id} borderWidth={1} rounded={'md'} padding={4} gap={4} flexDirection={{ base: 'column', md: 'row' }}
                    justifyContent={'space-between'} alignItems={{ md: 'center' }}>
                    <Box minWidth={0}>
                        <HStack spacing={2} flexWrap={'wrap'}>
                            <Text fontWeight={'semibold'}>{c.fullname}</Text>
                            {c.isAdmin && <Badge colorScheme={'yellow'} display={'inline-flex'} alignItems={'center'} gap={1}><ShieldCheck size={12} weight={'bold'} />Admin</Badge>}
                            {c.id === me && <Badge>You</Badge>}
                        </HStack>
                        <Text fontSize={'sm'} wordBreak={'break-all'}>
                            <Link href={`mailto:${c.email}`} color={'accent.text'}>{c.email}</Link>
                            {c.phone && <> · <Link href={`tel:${c.phone}`} color={'accent.text'}>{c.phone}</Link></>}
                        </Text>
                        <Text fontSize={'xs'} color={'text.secondary'}>
                            {[`Joined ${formatDate(c.createdAt)}`, c.city, c.lastOrder && `Last order ${formatDate(c.lastOrder)}`].filter(Boolean).join(' · ')}
                        </Text>
                    </Box>
                    <HStack spacing={5} flexShrink={0} justifyContent={'space-between'}>
                        <Box textAlign={{ md: 'right' }}>
                            <Text fontWeight={'semibold'}>{c.orders} order{c.orders === 1 ? '' : 's'}</Text>
                            <Text fontSize={'xs'} color={'text.secondary'}>
                                {peso(c.spent)} spent{c.activeOrders ? ` · ${c.activeOrders} open` : ''}
                            </Text>
                        </Box>
                        {c.id !== me &&
                            <Flex gap={1} flexDirection={{ base: 'row', md: 'column' }} alignItems={'stretch'}>
                                <Button size={'xs'} variant={'outline'} textTransform={'none'} colorScheme={c.isAdmin ? 'red' : undefined}
                                    onClick={() => setAction({ type: 'role', customer: c, makeAdmin: !c.isAdmin })}>
                                    {c.isAdmin ? 'Remove admin' : 'Make admin'}
                                </Button>
                                <Button size={'xs'} variant={'ghost'} textTransform={'none'}
                                    onClick={() => setAction({ type: 'reset', customer: c })}>
                                    Password reset link
                                </Button>
                            </Flex>}
                    </HStack>
                </Flex>
            ))}
            {!shown.length && <Text padding={6} textAlign={'center'} color={'text.secondary'} fontSize={'sm'}>No accounts match.</Text>}

            <ConfirmWithPassword action={action} onClose={() => setAction(null)}
                onDone={(list, message) => { setCustomers(list); setAction(null); toast.info(message) }} />
        </VStack>
    )
}

export default AdminCustomers
