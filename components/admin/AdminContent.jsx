// Admin "Site content" (in the Settings tab): contact details, announcement bar,
// homepage, About page and footer text. Saved together; shows on the site within a minute.
import {
    Box, Button, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, SimpleGrid, Spinner, Text, Textarea, VStack
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import { api } from '../../utils/api'
import { CONTENT_SECTIONS, DEFAULT_CONTENT, refreshSiteSettings, withDefaults } from '../../utils/content'

const AdminContent = () => {
    const [saved, setSaved] = useState(null)
    const [draft, setDraft] = useState(null)
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)
    const [saveError, setSaveError] = useState('')

    const load = () => {
        setError('')
        api('/api/admin/settings')
            .then(({ content }) => { const c = withDefaults(content); setSaved(c); setDraft(c) })
            .catch(e => setError(e.message))
    }
    useEffect(load, [])

    if (!draft) {
        return (
            <Flex justifyContent={'center'} paddingY={12}>
                {error ? <Text color={'danger.text'} fontSize={'sm'}>{error} <Button size={'xs'} onClick={load}>Retry</Button></Text> : <Spinner />}
            </Flex>
        )
    }

    const set = (section, key, value) => setDraft(d => ({ ...d, [section]: { ...d[section], [key]: value } }))
    const changed = JSON.stringify(draft) !== JSON.stringify(saved)
    const sectionChanged = (s) => JSON.stringify(draft[s.key]) !== JSON.stringify(saved[s.key])
    const isOriginal = (s) => JSON.stringify(draft[s.key]) === JSON.stringify(DEFAULT_CONTENT[s.key])

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setSaveError('')
        try {
            const { content } = await api('/api/admin/settings', { method: 'PATCH', body: { content: draft } })
            setSaved(content)
            setDraft(content)
            refreshSiteSettings()
            toast.info('Site content saved. It shows on the site within a minute.')
        } catch (err) {
            setSaveError(err.message)
            toast.error(err.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <VStack as={'form'} onSubmit={save} alignItems={'stretch'} spacing={5} paddingY={2} maxWidth={'3xl'} marginTop={8}>
            <Box>
                <Text fontWeight={'semibold'} fontSize={'lg'}>Site content</Text>
                <Text fontSize={'sm'} color={'text.secondary'}>
                    Text and contact details shown on the site. Edit any section, then save. Changes appear within about a minute.
                </Text>
            </Box>

            {CONTENT_SECTIONS.map(s => (
                <Box key={s.key} borderWidth={1} rounded={'md'} padding={{ base: 4, md: 6 }} bg={sectionChanged(s) ? 'accent.subtle' : 'white'}>
                    <Flex justifyContent={'space-between'} alignItems={'start'} gap={3}>
                        <Box>
                            <Text fontWeight={'semibold'}>{s.title}</Text>
                            {s.help && <Text fontSize={'sm'} color={'text.secondary'}>{s.help}</Text>}
                        </Box>
                        <Button size={'xs'} variant={'ghost'} textTransform={'none'} flexShrink={0} isDisabled={isOriginal(s)}
                            onClick={() => setDraft(d => ({ ...d, [s.key]: { ...DEFAULT_CONTENT[s.key] } }))}>
                            Use original text
                        </Button>
                    </Flex>
                    <SimpleGrid columns={{ base: 1, md: s.key === 'business' ? 2 : 1 }} spacing={4} marginTop={4}>
                        {s.fields.map(f => {
                            const value = draft[s.key][f.key] ?? ''
                            const missing = f.required && !value.trim()
                            const Field = f.type === 'textarea' ? Textarea : Input
                            return (
                                <FormControl key={f.key} isInvalid={missing} gridColumn={f.type === 'textarea' ? '1 / -1' : undefined}>
                                    <FormLabel fontSize={'sm'} marginBottom={1}>{f.label}</FormLabel>
                                    <Field size={'sm'} value={value} maxLength={f.max} rows={f.type === 'textarea' ? 3 : undefined}
                                        type={f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : f.type === 'phone' ? 'tel' : 'text'}
                                        onChange={e => set(s.key, f.key, e.target.value)} />
                                    {missing
                                        ? <FormErrorMessage fontSize={'xs'}>This can’t be empty.</FormErrorMessage>
                                        : <FormHelperText fontSize={'xs'}>
                                            {f.help}{f.help && value.length > f.max * 0.8 ? ' · ' : ''}
                                            {value.length > f.max * 0.8 ? `${value.length}/${f.max}` : ''}
                                        </FormHelperText>}
                                </FormControl>
                            )
                        })}
                    </SimpleGrid>
                </Box>
            ))}

            <Flex position={'sticky'} bottom={{ base: 'calc(var(--tabbar-height) + env(safe-area-inset-bottom))', lg: 0 }} bg={'bg.surface'} paddingY={3} borderTopWidth={1} gap={3} alignItems={'center'} flexWrap={'wrap'} zIndex={1}>
                <Button type={'submit'} isLoading={saving} isDisabled={!changed} textTransform={'none'}>Save site content</Button>
                {changed && <Button variant={'ghost'} textTransform={'none'} onClick={() => { setDraft(saved); setSaveError('') }}>Undo changes</Button>}
                {saveError
                    ? <Text fontSize={'sm'} color={'danger.text'}>{saveError}</Text>
                    : changed && <Text fontSize={'sm'} color={'text.secondary'}>Unsaved changes are highlighted.</Text>}
            </Flex>
        </VStack>
    )
}

export default AdminContent
