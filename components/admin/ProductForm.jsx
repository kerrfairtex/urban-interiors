// Admin form for adding a new product or editing an existing one: every field the
// shop shows, photos (add, remove, reorder), view photos and the priced options.
import {
    Box, Button, Checkbox, CheckboxGroup, Flex, FormControl, FormHelperText, FormLabel, Grid, HStack, IconButton,
    Image, Input, InputGroup, InputLeftAddon, Select, Stack, Switch, Text, Textarea, VStack, Wrap
} from '@chakra-ui/react'
import { ArrowLeft, CaretLeft, CaretRight, Plus, Trash, X } from 'phosphor-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'

import ProductDetailsForm, { detailsForSave, detailsFromProduct, emptyDetails } from './ProductDetailsForm'
import { api } from '../../utils/api'
import { useAdminCategories } from './useAdminCategories'
import { priceLabel } from '../../utils/productOptions'
import { uploadImage } from '../../utils/uploadImage'

const SUBCATEGORIES = [
    { value: 'featured', label: 'Featured' },
    { value: 'trending', label: 'Trending' },
    { value: 'new arrival', label: 'New arrival' },
    { value: 'on sale', label: 'On sale' },
    { value: 'none', label: 'None of these' }
]
const FT_TO_CM = 30.48
const DIMS = [
    { key: 'width', label: 'Width' },
    { key: 'length', label: 'Depth' },
    { key: 'height', label: 'Height' }
]
// Products store overall size in feet; the form shows centimetres like the rest of the shop.
const toCm = (ft) => (ft === null || ft === undefined || ft === '' ? '' : String(Math.round(Number(ft) * FT_TO_CM * 10) / 10))

const initialForm = (p, firstCategory) => ({
    productName: p?.productName || '',
    productPrice: p ? String(p.productPrice) : '',
    category: p?.category || firstCategory || '',
    subcategory: p?.subcategory?.length ? p.subcategory : ['none'],
    colors: p?.color?.length
        ? p.color.map((name, i) => ({ name, value: p.colorValue?.[i] || '#C8955C' }))
        : [{ name: 'Natural', value: '#C8955C' }],
    width: toCm(p?.width),
    length: toCm(p?.length),
    height: toCm(p?.height),
    desc: p?.desc || '',
    hidden: !!p?.hidden
})

const Field = ({ label, hint, error, children, ...rest }) => (
    <FormControl isInvalid={!!error} {...rest}>
        <FormLabel fontSize={'sm'} marginBottom={1}>{label}</FormLabel>
        {children}
        {error ? <Text color={'danger.text'} fontSize={'xs'} marginTop={1}>{error}</Text>
            : hint && <FormHelperText fontSize={'xs'} marginTop={1}>{hint}</FormHelperText>}
    </FormControl>
)

const ProductForm = ({ product, onSaved, onCancel }) => {
    const editing = !!product
    const CATEGORIES = useAdminCategories()
    const [form, setForm] = useState(() => initialForm(product, CATEGORIES[0]?.slug))
    // Each photo is either saved ({ url }) or newly chosen ({ file, preview }).
    const [photos, setPhotos] = useState(() => (product?.images || []).map(url => ({ url })))
    const [details, setDetails] = useState(() => (product ? detailsFromProduct(product.details) : emptyDetails()))
    const [views, setViews] = useState(() => ({ ...(product?.details?.views || {}) }))
    const [viewFiles, setViewFiles] = useState({})
    const [saving, setSaving] = useState('')
    const [error, setError] = useState('')
    // Only the saved sizes are compared against this, so the default category isn't needed.
    const original = useMemo(() => initialForm(product), [product])

    // Free the in-browser previews of newly chosen photos when the form closes.
    const previews = useRef([])
    useEffect(() => () => previews.current.forEach(url => URL.revokeObjectURL(url)), [])

    const set = (key, value) => setForm(f => ({ ...f, [key]: value }))

    const addPhotos = (files) => {
        const added = Array.from(files || []).map(file => ({ file, preview: URL.createObjectURL(file) }))
        previews.current.push(...added.map(a => a.preview))
        setPhotos(list => [...list, ...added].slice(0, 12))
    }
    const movePhoto = (i, by) => setPhotos(list => {
        const next = [...list]
        const j = i + by
        if (j < 0 || j >= next.length) return list
        ;[next[i], next[j]] = [next[j], next[i]]
        return next
    })

    const setColor = (i, key, value) => set('colors', form.colors.map((c, j) => (j === i ? { ...c, [key]: value } : c)))

    // Unchanged sizes are sent back exactly as stored, so opening and saving changes nothing.
    const dimForSave = (key) =>
        form[key] === original[key] && product ? product[key] : Number(form[key]) / FT_TO_CM

    const save = async () => {
        setError('')
        const colors = form.colors.filter(c => c.name.trim())
        if (!form.productName.trim()) return setError('Enter a product name')
        if (!(Number(form.productPrice) > 0)) return setError('Enter a price above zero')
        if (!colors.length) return setError('Add at least one color')
        if (DIMS.some(d => !(Number(form[d.key]) > 0))) return setError('Enter the width, depth and height in cm')
        if (!photos.length) return setError('Add at least one photo')
        if (form.desc.trim().length < 10) return setError('Write a description of at least 10 characters')

        try {
            setSaving('Uploading photos…')
            const images = []
            for (const p of photos) images.push(p.url || await uploadImage(p.file, form.category))
            const nextViews = { ...views }
            for (const [key, file] of Object.entries(viewFiles)) {
                if (file) nextViews[key] = await uploadImage(file, `${form.category}/${key}`)
            }
            setSaving('Saving…')
            const body = {
                productName: form.productName.trim(),
                productPrice: Number(form.productPrice),
                category: form.category,
                subcategory: form.subcategory,
                color: colors.map(c => c.name.trim()),
                colorValue: colors.map(c => c.value),
                width: dimForSave('width'),
                length: dimForSave('length'),
                height: dimForSave('height'),
                desc: form.desc.trim(),
                hidden: form.hidden,
                images,
                details: { ...detailsForSave(details), views: nextViews }
            }
            const { product: saved } = await api('/api/admin/products', {
                method: editing ? 'PATCH' : 'POST',
                body: editing ? { id: product.pid, ...body } : body
            })
            toast.success(editing ? 'Product updated' : 'Product added')
            onSaved(saved)
        } catch (e) {
            setError(e.message)
        } finally {
            setSaving('')
        }
    }

    const previewPrice = useMemo(() => {
        try {
            return priceLabel({
                productPrice: Number(form.productPrice) || 0,
                color: form.colors.map(c => c.name), colorValue: form.colors.map(c => c.value),
                details: detailsForSave(details)
            })
        } catch { return '' }
    }, [form.productPrice, form.colors, details])

    return (
        <VStack alignItems={'stretch'} spacing={6} paddingY={2}>
            <Flex alignItems={'center'} gap={3} flexWrap={'wrap'}>
                <IconButton variant={'ghost'} aria-label={'Back to products'} icon={<ArrowLeft size={20} />} onClick={onCancel} />
                <Box flex={1}>
                    <Text fontWeight={'bold'} fontSize={'xl'}>{editing ? 'Edit product' : 'Add new product'}</Text>
                    {editing && <Text fontSize={'sm'} color={'text.secondary'}>{product.productName}</Text>}
                </Box>
                <HStack>
                    <Switch id={'shown'} colorScheme={'brand'} isChecked={!form.hidden} onChange={e => set('hidden', !e.target.checked)} />
                    <FormLabel htmlFor={'shown'} margin={0} fontSize={'sm'}>{form.hidden ? 'Hidden from shop' : 'Shown in shop'}</FormLabel>
                </HStack>
            </Flex>

            <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
                <VStack alignItems={'stretch'} spacing={4}>
                    <Field label={'Product name'}>
                        <Input value={form.productName} onChange={e => set('productName', e.target.value)} maxLength={120}
                            placeholder={'Rowan Shaker Extension Dining Table'} />
                    </Field>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                        <Field label={'Base price'} hint={previewPrice ? `Shown in the shop as: ${previewPrice}` : ''}>
                            <InputGroup>
                                <InputLeftAddon>₱</InputLeftAddon>
                                <Input type={'number'} min={0} value={form.productPrice} onChange={e => set('productPrice', e.target.value)} />
                            </InputGroup>
                        </Field>
                        <Field label={'Category'}>
                            <Select value={form.category} onChange={e => set('category', e.target.value)}>
                                {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.title}{c.hidden ? ' (hidden in menus)' : ''}</option>)}
                            </Select>
                        </Field>
                    </Stack>
                    <Field label={'Description'}>
                        <Textarea rows={5} value={form.desc} onChange={e => set('desc', e.target.value)} maxLength={4000} />
                    </Field>
                    <Field label={'Highlight on the homepage'}>
                        <CheckboxGroup value={form.subcategory} onChange={v => {
                            // "None" and the real tags exclude each other.
                            const picked = v.includes('none') && !form.subcategory.includes('none') ? ['none'] : v.filter(x => x !== 'none')
                            set('subcategory', picked.length ? picked : ['none'])
                        }}>
                            <Wrap spacing={4}>
                                {SUBCATEGORIES.map(s => <Checkbox key={s.value} value={s.value} colorScheme={'brand'}>{s.label}</Checkbox>)}
                            </Wrap>
                        </CheckboxGroup>
                    </Field>
                </VStack>

                <VStack alignItems={'stretch'} spacing={4}>
                    <Field label={'Overall size (cm)'} hint={'Used when the product has no size options below.'}>
                        <Grid templateColumns={'repeat(3, 1fr)'} gap={2}>
                            {DIMS.map(d => (
                                <Box key={d.key}>
                                    <Input type={'number'} min={0} step={'0.1'} value={form[d.key]} onChange={e => set(d.key, e.target.value)} aria-label={`${d.label} in cm`} />
                                    <Text fontSize={'xs'} color={'text.secondary'} textAlign={'center'}>{d.label}</Text>
                                </Box>
                            ))}
                        </Grid>
                    </Field>
                    <Field label={'Colors'} hint={'Customers pick one; colors do not change the price.'}>
                        <VStack alignItems={'stretch'} spacing={2}>
                            {form.colors.map((c, i) => (
                                <HStack key={i}>
                                    <Input type={'color'} w={'48px'} p={1} value={c.value} onChange={e => setColor(i, 'value', e.target.value)} aria-label={'Color swatch'} />
                                    <Input size={'md'} value={c.name} onChange={e => setColor(i, 'name', e.target.value)} placeholder={'Color name'} maxLength={40} />
                                    <IconButton variant={'ghost'} aria-label={'Remove color'} icon={<Trash size={16} color={'#E53E3E'} />}
                                        isDisabled={form.colors.length === 1}
                                        onClick={() => set('colors', form.colors.filter((_, j) => j !== i))} />
                                </HStack>
                            ))}
                            <Button size={'xs'} variant={'ghost'} borderWidth={1} leftIcon={<Plus size={12} />} alignSelf={'start'}
                                onClick={() => set('colors', [...form.colors, { name: '', value: '#C8955C' }])}>
                                Add color
                            </Button>
                        </VStack>
                    </Field>
                </VStack>
            </Grid>

            <Field label={'Photos'} hint={'The first photo is the cover shown in the shop. Use the arrows to reorder.'}>
                <Wrap spacing={3}>
                    {photos.map((p, i) => (
                        <Box key={p.url || p.preview} position={'relative'} borderWidth={i === 0 ? 2 : 1}
                            borderColor={i === 0 ? 'accent.solid' : 'border.default'} rounded={'md'} overflow={'hidden'}>
                            <Image src={p.url || p.preview} alt={`Photo ${i + 1}`} boxSize={'110px'} objectFit={'cover'} />
                            {i === 0 && <Text position={'absolute'} top={1} left={1} fontSize={'2xs'} bg={'accent.solid'} color={'white'} px={1} rounded={'sm'}>Cover</Text>}
                            {!p.url && <Text position={'absolute'} bottom={7} left={1} fontSize={'2xs'} bg={'blackAlpha.700'} color={'white'} px={1} rounded={'sm'}>New</Text>}
                            <IconButton size={'xs'} position={'absolute'} top={1} right={1} rounded={'full'} colorScheme={'red'}
                                aria-label={`Remove photo ${i + 1}`} icon={<X size={10} weight={'bold'} />}
                                onClick={() => setPhotos(list => list.filter((_, j) => j !== i))} />
                            <HStack position={'absolute'} bottom={0} insetX={0} justifyContent={'space-between'} bg={'whiteAlpha.800'}>
                                <IconButton size={'xs'} variant={'ghost'} aria-label={'Move left'} icon={<CaretLeft size={14} />}
                                    isDisabled={i === 0} onClick={() => movePhoto(i, -1)} />
                                <IconButton size={'xs'} variant={'ghost'} aria-label={'Move right'} icon={<CaretRight size={14} />}
                                    isDisabled={i === photos.length - 1} onClick={() => movePhoto(i, 1)} />
                            </HStack>
                        </Box>
                    ))}
                    <Flex as={'label'} boxSize={'110px'} borderWidth={2} borderStyle={'dashed'} borderColor={'border.strong'} rounded={'md'}
                        alignItems={'center'} justifyContent={'center'} flexDirection={'column'} cursor={'pointer'}
                        _hover={{ borderColor: 'accent.solid' }} fontSize={'xs'} color={'text.secondary'} textAlign={'center'}>
                        <Plus size={20} />
                        Add photos
                        <Input type={'file'} multiple accept={'image/png, image/jpeg, image/webp'} display={'none'}
                            onChange={e => { addPhotos(e.target.files); e.target.value = '' }} />
                    </Flex>
                </Wrap>
            </Field>

            <ProductDetailsForm
                details={details}
                setDetails={setDetails}
                viewFiles={viewFiles}
                setViewFiles={setViewFiles}
                views={views}
                setViews={setViews}
            />

            <Box position={'sticky'} bottom={{ base: 'calc(var(--tabbar-height) + env(safe-area-inset-bottom))', lg: 0 }} bg={'bg.surface'} borderTopWidth={1} paddingY={3} zIndex={1}>
                {error && <Text color={'danger.text'} fontSize={'sm'} marginBottom={2} role={'alert'}>{error}</Text>}
                <HStack>
                    <Button onClick={save} isLoading={!!saving} loadingText={saving} textTransform={'none'} paddingX={8}>
                        {editing ? 'Save changes' : 'Add product'}
                    </Button>
                    <Button variant={'ghost'} onClick={onCancel} textTransform={'none'} isDisabled={!!saving}>Cancel</Button>
                </HStack>
            </Box>
        </VStack>
    )
}

export default ProductForm
