// A small single-series bar chart of counts per day, with a hover/focus tooltip
// and a table view for screen readers and exact numbers.
import { Box, Table, Tbody, Td, Text, Th, Thead, Tr } from '@chakra-ui/react'
import { useState } from 'react'

const BAR = '#bd8a32' // the site's gold (hsl 38 58% 47%), validated for contrast on white
const W = 600
const H = 150
const PAD = { top: 14, right: 4, bottom: 22, left: 4 }

const dayLabel = (iso, long) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-PH',
    long ? { weekday: 'short', month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric' })

// A bar with only its top (data end) corners rounded, sitting on the baseline.
const barPath = (x, y, w, h, r) => {
    const rr = Math.min(r, w / 2, h)
    return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`
}

// unit is singular ("order"); units is the plural when it isn't just unit + "s" ("inquiries").
const DailyBars = ({ title, data, valueKey, unit, units = `${unit}s` }) => {
    const label = (n) => (n === 1 ? unit : units)
    const [active, setActive] = useState(null)
    const [showTable, setShowTable] = useState(false)
    const values = data.map(d => d[valueKey])
    const peak = Math.max(0, ...values)
    const max = Math.max(1, peak)
    const total = values.reduce((a, b) => a + b, 0)
    const plotW = W - PAD.left - PAD.right
    const plotH = H - PAD.top - PAD.bottom
    const step = plotW / data.length
    const gap = 2
    const barW = Math.max(1, step - gap)
    const y = (v) => PAD.top + plotH - (v / max) * plotH
    const a = active === null ? null : data[active]

    return (
        <Box borderWidth={1} rounded={'md'} padding={4} position={'relative'}>
            <Text fontSize={'sm'} fontWeight={'semibold'}>{title}</Text>
            <Text fontSize={'xs'} color={'text.secondary'} marginBottom={2}>
                {total} {label(total)} in the last {data.length} days · busiest day {peak || '—'}
            </Text>

            <Box position={'relative'} onMouseLeave={() => setActive(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} width={'100%'} role={'img'}
                    aria-label={`${title}: ${total} in the last ${data.length} days. Use "Show as table" for each day.`}>
                    {/* Recessive guide at the top value */}
                    {peak > 0 && <>
                    <line x1={PAD.left} x2={W - PAD.right} y1={y(max)} y2={y(max)} stroke={'var(--chakra-colors-border-default)'} strokeDasharray={'3 3'} />
                    <text x={W - PAD.right} y={y(max) - 3} textAnchor={'end'} fontSize={11} fill={'var(--chakra-colors-text-muted)'}>{max}</text>
                    </>}
                    {data.map((d, i) => {
                        const v = d[valueKey]
                        const x = PAD.left + i * step + gap / 2
                        const h = (v / max) * plotH
                        return (
                            <g key={d.day}>
                                {v > 0 &&
                                    <path d={barPath(x, y(v), barW, h, 4)} fill={BAR} opacity={active === null || active === i ? 1 : 0.45} />}
                                {/* Hit target: the whole column, bigger than the bar */}
                                <rect x={PAD.left + i * step} y={PAD.top} width={step} height={plotH} fill={'transparent'}
                                    tabIndex={0} aria-label={`${dayLabel(d.day, true)}: ${v}`}
                                    onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} />
                            </g>
                        )
                    })}
                    <line x1={PAD.left} x2={W - PAD.right} y1={PAD.top + plotH} y2={PAD.top + plotH} stroke={'var(--chakra-colors-border-strong)'} />
                    {[0, Math.floor(data.length / 2), data.length - 1].map(i => (
                        <text key={i} x={PAD.left + i * step + step / 2} y={H - 6} fontSize={11} fill={'var(--chakra-colors-text-muted)'}
                            textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}>
                            {dayLabel(data[i].day)}
                        </text>
                    ))}
                </svg>
                {a &&
                    <Box position={'absolute'} top={0} pointerEvents={'none'}
                        left={`${((PAD.left + active * step + step / 2) / W) * 100}%`}
                        transform={`translateX(${active > data.length * 0.7 ? '-100%' : active < data.length * 0.3 ? '0' : '-50%'})`}
                        bg={'gray.800'} color={'white'} fontSize={'xs'} paddingX={2} paddingY={1} rounded={'md'} whiteSpace={'nowrap'}>
                        {dayLabel(a.day, true)} · <b>{a[valueKey]}</b> {label(a[valueKey])}
                    </Box>}
            </Box>

            <Text as={'button'} fontSize={'xs'} color={'text.secondary'} textDecoration={'underline'} marginTop={1}
                onClick={() => setShowTable(s => !s)} aria-expanded={showTable}>
                {showTable ? 'Hide table' : 'Show as table'}
            </Text>
            {showTable &&
                <Box maxHeight={'220px'} overflowY={'auto'} marginTop={2}>
                    <Table size={'sm'}>
                        <Thead><Tr><Th>Day</Th><Th isNumeric>{units}</Th></Tr></Thead>
                        <Tbody>
                            {[...data].reverse().map(d => (
                                <Tr key={d.day}><Td>{dayLabel(d.day, true)}</Td><Td isNumeric>{d[valueKey]}</Td></Tr>
                            ))}
                        </Tbody>
                    </Table>
                </Box>}
        </Box>
    )
}

export default DailyBars
