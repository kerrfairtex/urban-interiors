// Admin "Products" tab: every product (hidden ones too) with search and filters,
// and actions to add, edit, show/hide and delete.
import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Badge, Box, Button, Flex, HStack, Image, Input, InputGroup, InputLeftElement, Select, Spinner, Stack, Text, VStack
} from '@chakra-ui/react'
import { CloudArrowUp, MagnifyingGlass, Plus } from 'phosphor-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import ProductForm from './ProductForm'
import { api } from '../../utils/api'
import { copyToSupabase, isPhotoToMove } from '../../utils/moveOldPhoto'
import { titleFor } from '../../utils/categories'
import { useAdminCategories } from './useAdminCategories'
import { formatDate } from '../../utils/orderTracking'
import { priceLabel } from '../../utils/productOptions'

// Every photo a product uses: its photos and its view photos (front, side, ...).
const photosOf = (p) => [...new Set([...(p.images || []), ...Object.values(p.details?.views || {})])]

const AdminProducts = () => {
    const CATEGORIES = useAdminCategories()
    const categoryTitle = (slug) => titleFor(CATEGORIES, slug)
    const [products, setProducts] = useState(null)
    const [loadError, setLoadError] = useState('')
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState('')
    const [visibility, setVisibility] = useState('')
    // null = list, 'new' = adding, a product = editing it.
    const [editing, setEditing] = useState(null)
    const [busyId, setBusyId] = useState(null)
    const [deleting, setDeleting] = useState(null)
    const [moving, setMoving] = useState('')
    const cancelRef = useRef()

    const load = () => {
        setLoadError('')
        api('/api/admin/products')
            .then(({ products }) => setProducts(products))
            .catch(e => setLoadError(e.message))
    }
    useEffect(load, [])

    const shown = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean)
        return (products || []).filter(p =>
            (!category || p.category === category) &&
            (!visibility || (visibility === 'hidden') === p.hidden) &&
            words.every(w => `${p.productName} ${p.desc} ${(p.color || []).join(' ')}`.toLowerCase().includes(w)))
    }, [products, query, category, visibility])

    const replace = (saved) => setProducts(list => {
        const rest = (list || []).filter(p => p.pid !== saved.pid)
        return [saved, ...rest]
    })

    // Moves every old Blob photo on every product to Supabase as a smaller copy, one at a
    // time in this browser, then points the product at the copy. A photo shared by several
    // products is uploaded once. The Blob originals stay as a backup.
    const moveOldPhotos = async () => {
        const jobs = (products || []).flatMap(p => photosOf(p).filter(isPhotoToMove).map(url => ({ pid: p.pid, folder: p.category || 'misc', url })))
        const copies = {}
        let moved = 0
        const failed = []
        for (const [i, job] of jobs.entries()) {
            setMoving(`Moving ${i + 1} of ${jobs.length}…`)
            try {
                copies[job.url] = copies[job.url] || await copyToSupabase(job.url, job.folder)
                const { product } = await api('/api/admin/products', {
                    method: 'PATCH', body: { id: job.pid, replaceImage: { from: job.url, to: copies[job.url] } }
                })
                setProducts(list => list.map(x => (x.pid === product.pid ? product : x)))
                moved++
            } catch (e) {
                failed.push(e.message)
            }
        }
        setMoving('')
        if (moved) toast.info(`${moved} photo${moved === 1 ? '' : 's'} moved to Supabase and made smaller.`)
        if (failed.length) toast.error(`${failed.length} photo${failed.length === 1 ? '' : 's'} couldn’t be moved (${failed[0]}). Try again.`)
    }

    const toggleHidden = async (p) => {
        setBusyId(p.pid)
        try {
            const { product } = await api('/api/admin/products', { method: 'PATCH', body: { id: p.pid, hidden: !p.hidden } })
            replace(product)
            toast.info(product.hidden ? 'Hidden from the shop' : 'Shown in the shop')
        } catch (e) {
            toast.error(e.message)
        } finally {
            setBusyId(null)
        }
    }

    const confirmDelete = async () => {
        const p = deleting
        setBusyId(p.pid)
        try {
            await api('/api/admin/products', { method: 'DELETE', body: { id: p.pid } })
            setProducts(list => list.filter(x => x.pid !== p.pid))
            toast.info('Product deleted')
        } catch (e) {
            toast.error(e.message)
        } finally {
            setBusyId(null)
            setDeleting(null)
        }
    }

    if (editing) {
        return (
            <ProductForm
                key={editing === 'new' ? 'new' : editing.pid}
                product={editing === 'new' ? null : editing}
                onCancel={() => setEditing(null)}
                onSaved={(saved) => { replace(saved); setEditing(null) }} />
        )
    }

    return (
        <VStack alignItems={'stretch'} spacing={4} paddingY={2}>
            <Stack direction={{ base: 'column', md: 'row' }} spacing={3}>
                <InputGroup flex={2}>
                    <InputLeftElement pointerEvents={'none'}><MagnifyingGlass size={18} color={'#718096'} /></InputLeftElement>
                    <Input placeholder={'Search products'} value={query} onChange={e => setQuery(e.target.value)} aria-label={'Search products'} />
                </InputGroup>
                <Select flex={1} value={category} onChange={e => setCategory(e.target.value)} aria-label={'Category'}>
                    <option value={''}>All categories</option>
                    {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.title}{c.hidden ? ' (hidden)' : ''}</option>)}
                </Select>
                <Select flex={1} value={visibility} onChange={e => setVisibility(e.target.value)} aria-label={'Visibility'}>
                    <option value={''}>Shown and hidden</option>
                    <option value={'shown'}>Shown in shop</option>
                    <option value={'hidden'}>Hidden</option>
                </Select>
                <Button leftIcon={<Plus size={16} />} onClick={() => setEditing('new')} textTransform={'none'} flexShrink={0}>
                    Add product
                </Button>
            </Stack>

            {loadError && <Text color={'danger.text'} fontSize={'sm'}>{loadError} <Button size={'xs'} onClick={load}>Retry</Button></Text>}
            {!products && !loadError && <Flex justifyContent={'center'} paddingY={10}><Spinner /></Flex>}

            {products && (() => {
                const n = products.reduce((sum, p) => sum + photosOf(p).filter(isPhotoToMove).length, 0)
                if (!n && !moving) return null
                const items = products.filter(p => photosOf(p).some(isPhotoToMove)).length
                return (
                    <Box borderWidth={1} borderColor={'border.strong'} rounded={'md'} padding={4} bg={'bg.subtle'}>
                        <Text fontSize={'sm'} fontWeight={'semibold'}>
                            {n} product photo{n === 1 ? ' is' : 's are'} not in Supabase yet ({items} product{items === 1 ? '' : 's'})
                        </Text>
                        <Text fontSize={'xs'} color={'text.secondary'} marginTop={1} marginBottom={3}>
                            Older uploads are full camera size and load slowly on phones; photo-album files are stored
                            with the site’s code. Moving them saves a copy (shrunk if large) in Supabase;
                            the products stay the same otherwise. Keep this page open until it finishes.
                        </Text>
                        <Button size={'sm'} leftIcon={<CloudArrowUp size={16} />} textTransform={'none'}
                            isLoading={!!moving} loadingText={moving} isDisabled={!!busyId}
                            onClick={moveOldPhotos}>
                            Move {n} photo{n === 1 ? '' : 's'} to Supabase
                        </Button>
                    </Box>
                )
            })()}

            {products &&
                <Text fontSize={'sm'} color={'text.secondary'}>
                    {shown.length} of {products.length} products · {products.filter(p => p.hidden).length} hidden
                </Text>}

            <VStack alignItems={'stretch'} spacing={0} borderWidth={products?.length ? 1 : 0} rounded={'md'} divider={<Box borderBottomWidth={1} />}>
                {shown.map(p => (
                    <Flex key={p.pid} gap={4} padding={3} alignItems={'center'} flexWrap={{ base: 'wrap', md: 'nowrap' }}
                        bg={p.hidden ? 'gray.50' : 'white'}>
                        <Image src={p.images?.[0]} alt={''} boxSize={'64px'} objectFit={'cover'} rounded={'md'} flexShrink={0}
                            opacity={p.hidden ? 0.5 : 1} fallback={<Box boxSize={'64px'} bg={'bg.muted'} rounded={'md'} flexShrink={0} />} />
                        <Box flex={1} minWidth={'180px'}>
                            <HStack spacing={2}>
                                <Text fontWeight={'semibold'} fontSize={'sm'} noOfLines={1}>{p.productName}</Text>
                                {p.hidden && <Badge colorScheme={'gray'}>Hidden</Badge>}
                            </HStack>
                            <Text fontSize={'xs'} color={'text.secondary'}>
                                {categoryTitle(p.category)} · {priceLabel(p)}
                                {p.updatedAt ? ` · Edited ${formatDate(p.updatedAt)}` : ''}
                            </Text>
                        </Box>
                        <HStack spacing={2} flexShrink={0} flexWrap={'wrap'} rowGap={2}>
                            <Button size={'sm'} textTransform={'none'} onClick={() => setEditing(p)}>Edit</Button>
                            <Button size={'sm'} variant={'outline'} textTransform={'none'} isLoading={busyId === p.pid}
                                onClick={() => toggleHidden(p)}>
                                {p.hidden ? 'Show' : 'Hide'}
                            </Button>
                            {!p.hidden &&
                                <Button as={'a'} href={`/${p.category}/${p.pid}`} target={'_blank'} rel={'noopener'}
                                    size={'sm'} variant={'ghost'} textTransform={'none'}>
                                    View
                                </Button>}
                            <Button size={'sm'} variant={'ghost'} colorScheme={'red'} textTransform={'none'}
                                onClick={() => setDeleting(p)}>
                                Delete
                            </Button>
                        </HStack>
                    </Flex>
                ))}
                {products && !shown.length &&
                    <Text padding={6} textAlign={'center'} color={'text.secondary'} fontSize={'sm'}>No products match.</Text>}
            </VStack>

            <AlertDialog isOpen={!!deleting} leastDestructiveRef={cancelRef} onClose={() => setDeleting(null)}>
                <AlertDialogOverlay>
                    <AlertDialogContent>
                        <AlertDialogHeader fontSize={'md'}>Delete “{deleting?.productName}”?</AlertDialogHeader>
                        <AlertDialogBody fontSize={'sm'}>
                            This removes the product for good and takes it out of customers’ carts and wishlists.
                            Past orders and inquiries keep their details. If you may sell it again, choose
                            <b> Hide</b> instead.
                        </AlertDialogBody>
                        <AlertDialogFooter gap={2}>
                            <Button ref={cancelRef} variant={'ghost'} textTransform={'none'} onClick={() => setDeleting(null)}>Keep it</Button>
                            <Button colorScheme={'red'} textTransform={'none'} isLoading={busyId === deleting?.pid} onClick={confirmDelete}>
                                Delete product
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </VStack>
    )
}

export default AdminProducts
