import {
    Button, FormControl, FormErrorMessage, FormHelperText, FormLabel, IconButton, Input, InputGroup, InputRightElement, Spinner, Text, VStack
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { Eye, EyeClosed } from 'phosphor-react'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import AuthCard from '../components/auth/AuthCard'
import { setProfile } from '../store/sessionReducer'
import { api } from '../utils/api'

const ResetPassword = () => {
    const router = useRouter()
    const dispatch = useDispatch()
    const token = typeof router.query.token === 'string' ? router.query.token : ''
    const [check, setCheck] = useState(null) // null = checking, else { valid, email }
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [show, setShow] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [done, setDone] = useState(null)

    useEffect(() => {
        if (!router.isReady) return
        if (!token) return setCheck({ valid: false })
        api(`/api/auth/reset?token=${encodeURIComponent(token)}`).then(setCheck).catch(() => setCheck({ valid: false }))
    }, [router.isReady, token])

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        if (password.length < 8) return setError('Password must be at least 8 characters.')
        if (password !== confirm) return setError('The two passwords don’t match.')
        setLoading(true)
        try {
            const { profile } = await api('/api/auth/reset', { method: 'POST', body: { token, password } })
            dispatch(setProfile(profile))
            setDone(profile)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    if (!check) return <AuthCard title={'Set a new password'}><Spinner alignSelf={'center'} /></AuthCard>

    if (done) {
        return (
            <AuthCard title={'Password changed'} sub={'You’re signed in. Any other devices signed in to this account have been signed out.'}>
                <Button as={NextLink} href={done.isAdmin ? '/admin' : '/'} textTransform={'none'}>
                    {done.isAdmin ? 'Go to admin' : 'Continue shopping'}
                </Button>
            </AuthCard>
        )
    }

    if (!check.valid) {
        return (
            <AuthCard title={'This link doesn’t work'} sub={'It has expired, was already used, or was copied incompletely. Links last 1 hour and work once.'}>
                <Button as={NextLink} href={'/forgot-password'} textTransform={'none'}>Get a new link</Button>
                <Button as={NextLink} href={'/login'} variant={'ghost'} textTransform={'none'}>Back to sign in</Button>
            </AuthCard>
        )
    }

    return (
        <AuthCard title={'Set a new password'} sub={check.email ? `For ${check.email}` : undefined}>
            <VStack as={'form'} onSubmit={submit} spacing={4} alignItems={'stretch'} noValidate>
                {/* Lets password managers save the new password against the right account. */}
                <input type={'email'} name={'username'} autoComplete={'username'} value={check.email || ''} readOnly hidden />
                <FormControl>
                    <FormLabel fontSize={'sm'}>New password</FormLabel>
                    <InputGroup>
                        <Input type={show ? 'text' : 'password'} autoComplete={'new-password'} autoFocus value={password}
                            onChange={e => setPassword(e.target.value)} focusBorderColor={'accent.solid'} />
                        <InputRightElement>
                            <IconButton size={'sm'} variant={'ghost'} aria-label={show ? 'Hide password' : 'Show password'}
                                icon={show ? <EyeClosed size={18} /> : <Eye size={18} />} onClick={() => setShow(s => !s)} />
                        </InputRightElement>
                    </InputGroup>
                    <FormHelperText fontSize={'xs'}>At least 8 characters.</FormHelperText>
                </FormControl>
                <FormControl isInvalid={!!error}>
                    <FormLabel fontSize={'sm'}>Type it again</FormLabel>
                    <Input type={show ? 'text' : 'password'} autoComplete={'new-password'} value={confirm}
                        onChange={e => setConfirm(e.target.value)} focusBorderColor={'accent.solid'} />
                    <FormErrorMessage>{error}</FormErrorMessage>
                </FormControl>
                <Button type={'submit'} isLoading={loading} textTransform={'none'}>Save new password</Button>
            </VStack>
            <Text fontSize={'xs'} color={'text.secondary'} textAlign={'center'}>
                Saving signs this account out on every other device.
            </Text>
        </AuthCard>
    )
}

export default ResetPassword
