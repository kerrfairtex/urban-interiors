import { Button, FormControl, FormErrorMessage, FormLabel, Input, Link, Text, VStack } from '@chakra-ui/react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

import AuthCard from '../components/auth/AuthCard'
import { api } from '../utils/api'

const ForgotPassword = () => {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [sent, setSent] = useState(false)

    // Pre-fill from the sign-in form (?email=...).
    useEffect(() => {
        if (typeof router.query.email === 'string') setEmail(router.query.email)
    }, [router.query.email])

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Enter a valid email address.')
        setLoading(true)
        try {
            await api('/api/auth/forgot', { method: 'POST', body: { email: email.trim() } })
            setSent(true)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    if (sent) {
        return (
            <AuthCard title={'Check your email'}>
                <Text fontSize={'sm'} color={'text.primary'}>
                    If <b>{email.trim()}</b> has an account, we’ve sent it a link to set a new password.
                    The link works once and expires in 1 hour.
                </Text>
                <Text fontSize={'sm'} color={'text.secondary'}>
                    No email after a few minutes? Check your spam folder, or message us on the{' '}
                    <Link as={NextLink} href={'/contact'} color={'accent.text'}>Contact page</Link> and we’ll send you a link.
                </Text>
                <Button as={NextLink} href={'/login'} textTransform={'none'}>Back to sign in</Button>
                <Button variant={'ghost'} size={'sm'} textTransform={'none'} onClick={() => setSent(false)}>Use a different email</Button>
            </AuthCard>
        )
    }

    return (
        <AuthCard title={'Forgot your password?'} sub={'Enter the email you signed up with and we’ll send you a link to set a new one.'}>
            <VStack as={'form'} onSubmit={submit} spacing={4} alignItems={'stretch'} noValidate>
                <FormControl isInvalid={!!error}>
                    <FormLabel fontSize={'sm'}>Email</FormLabel>
                    <Input type={'email'} autoComplete={'email'} autoFocus value={email} onChange={e => setEmail(e.target.value)}
                        placeholder={'you@mail.com'} focusBorderColor={'accent.solid'} />
                    <FormErrorMessage>{error}</FormErrorMessage>
                </FormControl>
                <Button type={'submit'} isLoading={loading} loadingText={'Sending…'} textTransform={'none'}>Send reset link</Button>
            </VStack>
            <Text fontSize={'sm'} textAlign={'center'} color={'text.secondary'}>
                Remembered it? <Link as={NextLink} href={'/login'} color={'accent.text'} fontWeight={'medium'}>Sign in</Link>
            </Text>
        </AuthCard>
    )
}

export default ForgotPassword
