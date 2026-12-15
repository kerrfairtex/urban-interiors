// Admin "Categories" tab: add, rename, reorder, show/hide, set a cover photo and
// delete (only when empty). Changes show on the site within about a minute.
import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Badge, Box, Button, Flex, FormControl, FormHelperText, HStack, IconButton, Image, Input, Spinner, Text, Tooltip, VStack
} from '@chakra-ui/react'
import { ArrowDown, ArrowUp, Check, CloudArrowUp, ImageSquare, PencilSimple, Plus, X } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import { setAdminCategories } from './useAdminCategories'
import { api } from '../../utils/api'
import { refreshCategories, RESERVED_SLUGS, slugify } from '../../utils/categories'
import { uploadImage } from '../../utils/uploadImage'
import { copyToSupabase, isPhotoToMove } from '../../utils/moveOldPhoto'

const AdminCategories = () => {
    const [categories, setCategories] = useState(null)
    const [error, setError] = useState('')
    const [newTitle, setNewTitle] = useState('')
    const [adding, setAdding] = useState(false)
    const [busy, setBusy] = useState(null)
    const [renaming, setRenaming] = useState(null) // { slug, title }
    const [deleting, setDeleting] = useState(null)
    const [moving, setMoving] = useState('') // progress text while moving old cover photos
    const cancelRef = useRef()
    const fileInputs = useRef({})

    const apply = (list) => {
        setCategories(list)
        setAdminCategories(list)
        refreshCategories()
    }

    const load = () => {
        setError('')
        api('/api/admin/categories').then(({ categories }) => apply(categories)).catch(e => setError(e.message))
    }
    useEffect(load, [])

    // Runs an update for one category, with its buttons showing as busy.
    const run = async (slug, method, body, message) => {
        setBusy(slug)
        try {
            const { categories } = await api('/api/admin/categories', { method, body })
            apply(categories)
            if (message) toast.info(message)
            return true
        } catch (e) {
            toast.error(e.message)
            return false
        } finally {
            setBusy(null)
        }
    }

    const add = async (e) => {
        e.preventDefault()
        setAdding(true)
        const ok = await run('new', 'POST', { title: newTitle }, 'Category added')
        setAdding(false)
        if (ok) setNewTitle('')
    }

    const saveRename = async () => {
        const ok = await run(renaming.slug, 'PATCH', { slug: renaming.slug, title: renaming.title }, 'Category renamed')
        if (ok) setRenaming(null)
    }

    const setCover = async (c, file) => {
        if (!file) return
        setBusy(c.slug)
        try {
            const url = await uploadImage(file, `categories/${c.slug}`)
            await run(c.slug, 'PATCH', { slug: c.slug, image: url }, 'Cover photo updated')
        } catch (e) {
            toast.error(e.message)
            setBusy(null)
        }
    }

    // Moves old Blob cover photos to Supabase Storage, one at a time, in this browser: download,
    // shrink (uploadImage does that), upload, then point the category at the new copy.
    // The Blob originals are left in place as a backup.
    const moveOldCovers = async () => {
        const old = categories.filter(c => isPhotoToMove(c.image))
        let moved = 0
        const failed = []
        for (const [i, c] of old.entries()) {
            setMoving(`Moving ${i + 1} of ${old.length}…`)
            try {
                const url = await copyToSupabase(c.image, `categories/${c.slug}`)
                const { categories: next } = await api('/api/admin/categories', { method: 'PATCH', body: { slug: c.slug, image: url } })
                apply(next)
                moved++
            } catch (e) {
                failed.push(e.message)
            }
        }
        setMoving('')
        if (moved) toast.info(`${moved} cover photo${moved === 1 ? '' : 's'} moved to Supabase and made smaller.`)
        if (failed.length) toast.error(`${failed.length} cover photo${failed.length === 1 ? '' : 's'} couldn’t be moved (${failed[0]}). Try again.`)
    }

    const newSlug = slugify(newTitle)
    const slugTaken = newSlug && (RESERVED_SLUGS.includes(newSlug) || (categories || []).some(c => c.slug === newSlug))

    if (!categories) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    return (
        <VStack alignItems={'stretch'} spacing={5} paddingY={2}>
            <Box as={'form'} onSubmit={add} borderWidth={1} rounded={'md'} padding={4}>
                <Text fontSize={'sm'} fontWeight={'semibold'} marginBottom={2}>Add a category</Text>
                <FormControl isInvalid={!!slugTaken}>
                    <HStack alignItems={'start'}>
                        <Input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder={'e.g. Outdoor Furniture'}
                            maxLength={60} aria-label={'New category name'} />
                        <Button type={'submit'} leftIcon={<Plus size={16} />} isLoading={adding} textTransform={'none'}
                            isDisabled={newTitle.trim().length < 2 || !!slugTaken} flexShrink={0}>
                            Add
                        </Button>
                    </HStack>
                    <FormHelperText fontSize={'xs'} color={slugTaken ? 'red.500' : undefined}>
                        {newSlug
                            ? slugTaken ? `The address /${newSlug} is already taken. Try a different name.`
                                : `Its page will be /${newSlug}. The address stays the same even if you rename it later.`
                            : 'New categories go at the end of the list; use the arrows to move them.'}
                    </FormHelperText>
                </FormControl>
            </Box>

            {(() => {
                const n = categories.filter(c => isPhotoToMove(c.image)).length
                if (!n) return null
                return (
                    <Box borderWidth={1} rounded={'md'} padding={4} bg={'bg.muted'}>
                        <Text fontSize={'sm'} fontWeight={'semibold'}>
                            {n} cover photo{n === 1 ? ' is' : 's are'} not in Supabase yet
                        </Text>
                        <Text fontSize={'xs'} color={'text.secondary'} marginTop={1} marginBottom={3}>
                            Older covers are large files (over 1 MB each) and slow the homepage down on phones.
                            Moving them saves a smaller copy in Supabase; the photos look the same.
                            Keep this page open until it finishes.
                        </Text>
                        <Button size={'sm'} leftIcon={<CloudArrowUp size={16} />} textTransform={'none'}
                            isLoading={!!moving} loadingText={moving} isDisabled={!!busy}
                            onClick={moveOldCovers}>
                            Move {n} cover photo{n === 1 ? '' : 's'} to Supabase
                        </Button>
                    </Box>
                )
            })()}

            <Text fontSize={'sm'} color={'text.secondary'}>
                The order below is the order in the menu, on the homepage and in the shop filter.
                Hidden categories are left out of those, but their products stay in the shop and search.
            </Text>

            <VStack alignItems={'stretch'} spacing={0} borderWidth={1} rounded={'md'} divider={<Box borderBottomWidth={1} />}>
                {categories.map((c, i) => (
                    <Flex key={c.slug} gap={3} padding={3} alignItems={'center'} flexWrap={{ base: 'wrap', md: 'nowrap' }}
                        bg={c.hidden ? 'gray.50' : 'white'}>
                        <VStack spacing={0}>
                            <IconButton size={'xs'} variant={'ghost'} aria-label={`Move ${c.title} up`} icon={<ArrowUp size={14} />}
                                isDisabled={i === 0 || !!busy} onClick={() => run(c.slug, 'PATCH', { slug: c.slug, move: 'up' })} />
                            <IconButton size={'xs'} variant={'ghost'} aria-label={`Move ${c.title} down`} icon={<ArrowDown size={14} />}
                                isDisabled={i === categories.length - 1 || !!busy} onClick={() => run(c.slug, 'PATCH', { slug: c.slug, move: 'down' })} />
                        </VStack>

                        <Tooltip label={c.image ? 'Change cover photo' : 'Add a cover photo'}>
                            <Box as={'button'} position={'relative'} boxSize={'56px'} rounded={'full'} overflow={'hidden'} flexShrink={0}
                                borderWidth={1} bg={'bg.muted'} onClick={() => fileInputs.current[c.slug]?.click()}
                                aria-label={`${c.image ? 'Change' : 'Add'} cover photo for ${c.title}`}>
                                {c.image
                                    ? <Image src={c.image} alt={''} boxSize={'56px'} objectFit={'cover'} opacity={c.hidden ? 0.5 : 1} />
                                    : <Flex boxSize={'56px'} alignItems={'center'} justifyContent={'center'} color={'text.muted'}><ImageSquare size={22} /></Flex>}
                            </Box>
                        </Tooltip>
                        <Input type={'file'} accept={'image/png, image/jpeg, image/webp'} display={'none'}
                            ref={el => { fileInputs.current[c.slug] = el }}
                            onChange={e => { setCover(c, e.target.files[0]); e.target.value = '' }} />

                        <Box flex={1} minWidth={'160px'}>
                            {renaming?.slug === c.slug
                                ? <HStack as={'form'} onSubmit={e => { e.preventDefault(); saveRename() }}>
                                    <Input size={'sm'} autoFocus value={renaming.title} maxLength={60} aria-label={'Category name'}
                                        onChange={e => setRenaming(r => ({ ...r, title: e.target.value }))}
                                        onKeyDown={e => e.key === 'Escape' && setRenaming(null)} />
                                    <IconButton type={'submit'} size={'sm'} aria-label={'Save name'} icon={<Check size={14} />}
                                        isLoading={busy === c.slug} isDisabled={renaming.title.trim().length < 2} />
                                    <IconButton size={'sm'} variant={'ghost'} aria-label={'Cancel rename'} icon={<X size={14} />}
                                        onClick={() => setRenaming(null)} />
                                </HStack>
                                : <HStack spacing={2}>
                                    <Text fontWeight={'semibold'} fontSize={'sm'}>{c.title}</Text>
                                    {c.hidden && <Badge>Hidden</Badge>}
                                    <IconButton size={'xs'} variant={'ghost'} aria-label={`Rename ${c.title}`} icon={<PencilSimple size={14} />}
                                        onClick={() => setRenaming({ slug: c.slug, title: c.title })} />
                                </HStack>}
                            <Text fontSize={'xs'} color={'text.secondary'}>
                                /{c.slug} · {c.products} product{c.products === 1 ? '' : 's'}
                                {c.products !== c.shown ? ` (${c.products - c.shown} hidden)` : ''}
                            </Text>
                        </Box>

                        <HStack spacing={2} flexShrink={0} flexWrap={'wrap'} rowGap={2}>
                            {c.image &&
                                <Button size={'sm'} variant={'ghost'} textTransform={'none'} isDisabled={!!busy}
                                    onClick={() => run(c.slug, 'PATCH', { slug: c.slug, image: null }, 'Cover photo removed')}>
                                    Remove photo
                                </Button>}
                            <Button size={'sm'} variant={'outline'} textTransform={'none'} isLoading={busy === c.slug && !renaming}
                                onClick={() => run(c.slug, 'PATCH', { slug: c.slug, hidden: !c.hidden }, c.hidden ? 'Category shown' : 'Category hidden')}>
                                {c.hidden ? 'Show' : 'Hide'}
                            </Button>
                            {!c.hidden &&
                                <Button as={'a'} href={`/${c.slug}`} target={'_blank'} rel={'noopener'} size={'sm'} variant={'ghost'} textTransform={'none'}>
                                    View
                                </Button>}
                            <Tooltip label={c.products ? 'Only empty categories can be deleted' : ''} isDisabled={!c.products}>
                                <Box>
                                    <Button size={'sm'} variant={'ghost'} colorScheme={'red'} textTransform={'none'}
                                        isDisabled={c.products > 0 || !!busy} onClick={() => setDeleting(c)}>
                                        Delete
                                    </Button>
                                </Box>
                            </Tooltip>
                        </HStack>
                    </Flex>
                ))}
            </VStack>

            <AlertDialog isOpen={!!deleting} leastDestructiveRef={cancelRef} onClose={() => setDeleting(null)}>
                <AlertDialogOverlay>
                    <AlertDialogContent>
                        <AlertDialogHeader fontSize={'md'}>Delete “{deleting?.title}”?</AlertDialogHeader>
                        <AlertDialogBody fontSize={'sm'}>
                            The category has no products. Its page /{deleting?.slug} will stop working.
                        </AlertDialogBody>
                        <AlertDialogFooter gap={2}>
                            <Button ref={cancelRef} variant={'ghost'} textTransform={'none'} onClick={() => setDeleting(null)}>Keep it</Button>
                            <Button colorScheme={'red'} textTransform={'none'} isLoading={busy === deleting?.slug}
                                onClick={async () => { await run(deleting.slug, 'DELETE', { slug: deleting.slug }, 'Category deleted'); setDeleting(null) }}>
                                Delete category
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </VStack>
    )
}

export default AdminCategories
