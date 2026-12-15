import { Box, Circle, Flex, Text, VStack } from '@chakra-ui/react'
import { Check, X } from 'phosphor-react'
import { CANCELLED, ORDER_STEPS, formatDate } from '../../utils/orderTracking'

// Progress steps (placed → being made → on the way → delivered) plus the notes the
// shop added along the way. `events` is the order's status history, oldest first.
const OrderTimeline = ({ status, events = [], compact = false, customerView = true }) => {
    const cancelled = status === CANCELLED
    const current = ORDER_STEPS.findIndex(s => s.status === status)
    // The most recent time each status was set.
    const reachedAt = {}
    for (const e of events) reachedAt[e.status] = e.at
    // Notes from the shop; a customer's own cancel reason is shown in the cancelled banner.
    const notes = events.filter(e => e.note && !e.byCustomer).slice().reverse()
    const cancelEvent = cancelled ? [...events].reverse().find(e => e.status === CANCELLED) : null
    const byCustomer = !!cancelEvent?.byCustomer

    return (
        <VStack alignItems={'stretch'} spacing={4} width={'full'}>
            {cancelled &&
                <Flex
                    alignItems={'center'}
                    gap={3}
                    bgColor={'danger.subtle'}
                    borderWidth={1}
                    borderColor={'danger.border'}
                    rounded={'md'}
                    padding={3}>
                    <Circle size={'28px'} bgColor={'red.500'} color={'white'} flexShrink={0}>
                        <X size={16} weight={'bold'} />
                    </Circle>
                    <Box>
                        <Text fontWeight={'semibold'} fontSize={'sm'}>
                            {byCustomer ? (customerView ? 'You cancelled this order' : 'Cancelled by the customer') : 'This order was cancelled'}
                        </Text>
                        {byCustomer && cancelEvent.note &&
                            <Text fontSize={'xs'} color={'text.body'}>Reason: {cancelEvent.note}</Text>}
                        {reachedAt[CANCELLED] &&
                            <Text fontSize={'xs'} color={'text.secondary'}>{formatDate(reachedAt[CANCELLED], true)}</Text>}
                    </Box>
                </Flex>}

            <Box as={'ol'} listStyleType={'none'} aria-label={'Order progress'}>
                {ORDER_STEPS.map((step, i) => {
                    const done = !cancelled && i <= current
                    const isCurrent = !cancelled && i === current
                    const last = i === ORDER_STEPS.length - 1
                    return (
                        <Flex as={'li'} key={step.status} gap={3} aria-current={isCurrent ? 'step' : undefined}>
                            <Flex flexDirection={'column'} alignItems={'center'}>
                                <Circle
                                    size={'26px'}
                                    bgColor={done ? 'accent.solid' : 'bg.surface'}
                                    borderWidth={2}
                                    borderColor={done ? 'accent.solid' : 'border.default'}
                                    color={'white'}>
                                    {done && <Check size={14} weight={'bold'} />}
                                </Circle>
                                {!last &&
                                    <Box
                                        width={'2px'}
                                        flex={1}
                                        minHeight={compact ? '18px' : '28px'}
                                        bgColor={!cancelled && i < current ? 'accent.solid' : 'border.default'} />}
                            </Flex>
                            <Box paddingBottom={last ? 0 : 3} marginTop={'2px'}>
                                <Text
                                    fontSize={'sm'}
                                    fontWeight={isCurrent ? 'bold' : 'medium'}
                                    color={done ? 'text.primary' : 'text.muted'}>
                                    {step.label}
                                    {done && reachedAt[step.status] &&
                                        <Text as={'span'} fontWeight={'normal'} color={'text.muted'} fontSize={'xs'} marginStart={2}>
                                            {formatDate(reachedAt[step.status], !compact)}
                                        </Text>}
                                </Text>
                                {isCurrent && !compact &&
                                    <Text fontSize={'xs'} color={'text.secondary'}>{step.hint}</Text>}
                            </Box>
                        </Flex>
                    )
                })}
            </Box>

            {notes.length > 0 &&
                <Box>
                    <Text fontSize={'xs'} fontWeight={'semibold'} color={'text.muted'} marginBottom={1}>
                        Updates from Ka Elton
                    </Text>
                    <VStack alignItems={'stretch'} spacing={2}>
                        {notes.map((e, i) => (
                            <Box key={i} borderStartWidth={3} borderColor={'accent.solid'} paddingStart={3}>
                                <Text fontSize={'sm'} whiteSpace={'pre-wrap'}>{e.note}</Text>
                                <Text fontSize={'xs'} color={'text.muted'}>{formatDate(e.at, true)} · {e.status}</Text>
                            </Box>
                        ))}
                    </VStack>
                </Box>}
        </VStack>
    )
}

export default OrderTimeline
