import {
    Box, Button, Flex, FormControl, FormHelperText, FormLabel, Link, Modal, ModalBody, ModalCloseButton, ModalContent,
    ModalFooter, ModalHeader, ModalOverlay, Select, Spinner, Table, TableContainer, Tbody, Td, Text, Textarea, Th, Thead, Tr
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { connect, useSelector } from "react-redux"
import { retrieveAllOrders, updateOrderStatus } from "../../store/orderReducer"
import { CANCELLED, ORDER_STATUSES, ORDER_STEPS } from "../../utils/orderTracking"
import OrderTimeline from "../order/OrderTimeline"
import { describeSelection, peso } from '../../utils/productOptions'

// What was ordered and where it goes, so staff know what to make and deliver.
const OrderDetails = ({ order }) => {
    const items = Array.isArray(order.items) ? order.items : []
    const subtotal = items.reduce((n, i) => n + (Number(i.price) || 0) * (Number(i.quantity) || 1), 0)
    return (
        <Box marginBottom={5}>
            <Text fontSize={'sm'} fontWeight={'semibold'} marginBottom={2}>Items</Text>
            {items.length === 0 && <Text fontSize={'sm'} color={'text.muted'}>No items saved on this order.</Text>}
            {items.map((i, n) => (
                <Flex key={`${i.pid}-${n}`} justifyContent={'space-between'} gap={3} fontSize={'sm'} paddingY={2}
                    borderBottomWidth={n === items.length - 1 ? 0 : 1}>
                    <Box minWidth={0}>
                        <Text fontWeight={'medium'}>
                            {i.pid && i.category
                                ? <Link href={`/${i.category}/${i.pid}`} isExternal color={'accent.text'}>{i.title}</Link>
                                : i.title} × {i.quantity || 1}
                        </Text>
                        {i.options && <Text fontSize={'xs'} color={'text.secondary'}>{describeSelection(i.options)}</Text>}
                        {i.color?.name && <Text fontSize={'xs'} color={'text.secondary'}>Color: {i.color.name}</Text>}
                    </Box>
                    <Text flexShrink={0}>{peso((Number(i.price) || 0) * (Number(i.quantity) || 1))}</Text>
                </Flex>
            ))}
            <Box fontSize={'sm'} marginTop={2}>
                <Flex justifyContent={'space-between'}><Text color={'text.secondary'}>Subtotal</Text><Text>{peso(subtotal)}</Text></Flex>
                {order.deliveryFee !== null && order.deliveryFee !== undefined &&
                    <Flex justifyContent={'space-between'}><Text color={'text.secondary'}>Delivery</Text><Text>{order.deliveryFee ? peso(order.deliveryFee) : 'Free'}</Text></Flex>}
                <Flex justifyContent={'space-between'} fontWeight={'semibold'}><Text>Total</Text><Text>{peso(order.totalPrice)}</Text></Flex>
            </Box>
            <Text fontSize={'sm'} fontWeight={'semibold'} marginTop={4} marginBottom={1}>Deliver to</Text>
            <Text fontSize={'sm'} whiteSpace={'pre-wrap'}>
                {order.fullname} · <Link href={`tel:${order.phone}`} color={'accent.text'}>{order.phone}</Link>
                {'\n'}{[order.address, order.city, order.state].filter(Boolean).join(', ')}
                {order.email && <>{'\n'}<Link href={`mailto:${order.email}`} color={'accent.text'}>{order.email}</Link></>}
            </Text>
        </Box>
    )
}

const statusLabel = (status) => {
    const step = ORDER_STEPS.find(s => s.status === status)
    return step && step.label !== status ? `${status} (${step.label})` : status
}

const UpdateOrderModal = ({ order, onClose, updateOrder }) => {
    const [status, setStatus] = useState(order.status)
    const [note, setNote] = useState('')
    const [saving, setSaving] = useState(false)

    const save = async () => {
        setSaving(true)
        const ok = await updateOrder(order.orderId, status, note.trim())
        setSaving(false)
        if (ok) onClose()
    }

    return (
        <Modal isOpen onClose={onClose} size={'xl'} scrollBehavior={'inside'}>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader fontSize={'md'}>
                    Update order {order.ref}
                    <Text fontSize={'sm'} fontWeight={'normal'} color={'text.secondary'}>
                        {order.fullname} · {order.phone} · {order.city}
                    </Text>
                </ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <OrderDetails order={order} />
                    <FormControl marginBottom={4}>
                        <FormLabel fontSize={'sm'}>Status</FormLabel>
                        <Select value={status} onChange={e => setStatus(e.target.value)}>
                            {ORDER_STATUSES.map(s => <option key={s} value={s}>{statusLabel(s)}</option>)}
                        </Select>
                    </FormControl>
                    <FormControl marginBottom={6}>
                        <FormLabel fontSize={'sm'}>Note for the customer (optional)</FormLabel>
                        <Textarea
                            value={note}
                            onChange={e => setNote(e.target.value)}
                            maxLength={500}
                            rows={3}
                            placeholder={'e.g. Finishing coat drying, delivery on Thursday morning.'} />
                        <FormHelperText fontSize={'xs'}>
                            The customer sees this note on their order tracking page.
                        </FormHelperText>
                    </FormControl>
                    <Text fontSize={'sm'} fontWeight={'semibold'} marginBottom={2}>History</Text>
                    <OrderTimeline status={order.status} events={order.events} compact customerView={false} />
                </ModalBody>
                <ModalFooter gap={2}>
                    <Button variant={'ghost'} onClick={onClose} textTransform={'none'}>Cancel</Button>
                    <Button
                        onClick={save}
                        isLoading={saving}
                        isDisabled={status === order.status && !note.trim()}
                        textTransform={'none'}>
                        Save update
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

const ViewOrders = ({ getAllOrders, updateOrder }) => {

    const { isLoaded, isFetching, error, data } = useSelector((state) => state.order)
    const [editingId, setEditingId] = useState(null)
    const editing = Array.isArray(data) ? data.find(o => o.orderId === editingId) : null

    useEffect(() => {
        getAllOrders()
    }, [getAllOrders])

    return (
        <Flex
            width={'full'}
            minHeight={'60vh'}
            paddingY={4}
            flexDirection={'column'}>

            {isFetching && <Flex justifyContent={'center'} paddingY={10}><Spinner /></Flex>}
            {!isFetching && error &&
                <Flex flexDirection={'column'} alignItems={'center'} gap={3} paddingY={10}>
                    <Text color={'danger.text'} fontSize={'sm'}>Couldn&apos;t load the orders. Check your connection and try again.</Text>
                    <Button size={'sm'} onClick={getAllOrders} textTransform={'none'}>Try again</Button>
                </Flex>}
            {!isFetching && !error && isLoaded && Array.isArray(data) && data.length === 0 &&
                <Text fontSize={'sm'} color={'text.muted'} paddingY={10} textAlign={'center'}>No orders yet.</Text>}

            {!isFetching && !error && Array.isArray(data) && data.length > 0 &&
            <TableContainer fontSize={'sm'}>
                <Table variant={'striped'} colorScheme={'gray'}>
                    <Thead>
                        <Tr>
                            <Th>Reference</Th>
                            <Th>Customer</Th>
                            <Th>Email</Th>
                            <Th>Phone number</Th>
                            <Th>Order date</Th>
                            <Th>Items</Th>
                            <Th>Total price</Th>
                            <Th>Status</Th>
                            <Th>Action</Th>
                        </Tr>
                    </Thead>

                    <Tbody>
                        {
                            isLoaded && Array.isArray(data) && data.map((item) => {
                                const lastNote = [...(item.events || [])].reverse().find(e => e.note)
                                return (
                                    <Tr key={item.orderId}>
                                        <Td fontWeight={'semibold'} letterSpacing={'wide'}>{item.ref}</Td>
                                        <Td>{item.fullname}</Td>
                                        <Td>{item.email}</Td>
                                        <Td>{item.phone}</Td>
                                        <Td>{new Date(item.date).toDateString().replace(' ', ', ')}</Td>
                                        <Td>{(item.items || []).reduce((n, i) => n + (Number(i.quantity) || 1), 0)}</Td>
                                        <Td>{peso(item.totalPrice)}</Td>
                                        <Td>
                                            <Text color={item.status === CANCELLED ? 'red.500' : 'accent.text'} fontWeight={'medium'}>
                                                {item.status}
                                            </Text>
                                            {lastNote &&
                                                <Box maxWidth={'220px'} whiteSpace={'normal'} fontSize={'xs'} color={'text.secondary'} noOfLines={2}>
                                                    {lastNote.byCustomer ? `Customer: ${lastNote.note}` : lastNote.note}
                                                </Box>}
                                        </Td>
                                        <Td>
                                            <Button
                                                size={'sm'}
                                                variant={'outline'}
                                                textTransform={'none'}
                                                onClick={() => setEditingId(item.orderId)}>
                                                View / update
                                            </Button>
                                        </Td>
                                    </Tr>
                                )
                            })
                        }
                    </Tbody>
                </Table>
            </TableContainer>}

            {editing &&
                <UpdateOrderModal
                    key={editing.orderId}
                    order={editing}
                    onClose={() => setEditingId(null)}
                    updateOrder={updateOrder} />}

        </Flex>
    )
}

export const matchDispatchToProps = dispatch => {
    return {
        getAllOrders: () => dispatch(retrieveAllOrders()),
        updateOrder: (orderId, status, note) => dispatch(updateOrderStatus(orderId, status, note))
    }
}

export default connect(null, matchDispatchToProps)(ViewOrders)
