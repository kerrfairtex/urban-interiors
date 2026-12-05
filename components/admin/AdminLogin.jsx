// Sign-in shown at /admin when nobody is signed in, and the "no access" screen for
// signed-in customers. There is deliberately no sign-up here: admin accounts are
// never created or granted by the website (see pages/api/auth/signup.js).
import {
    Alert, AlertIcon, Button, Flex, FormControl, FormErrorMessage, FormLabel, IconButton, Input, InputGroup,
    InputRightElement, Link, Spinner, Text, VStack
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { Eye, EyeClosed, LockKey } from 'phosphor-react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

import Meta from '../meta/Meta'
import { signOut } from '../../store/logoutReducer'
import { refreshSession, setProfile } from '../../store/sessionReducer'
import { api } from '../../utils/api'

const Card = ({ children }) => (
    <Flex minHeight={'70vh'} alignItems={'center'} justifyContent={'center'} paddingX={4} paddingY={12}>
        <Meta title={'Admin sign in | Ka Elton Furniture'} />
        <VStack as={'section'} width={'full'} maxWidth={'sm'} spacing={5} alignItems={'stretch'}
            borderWidth={1} rounded={'lg'} bg={'bg.surface'} padding={{ base: 6, md: 8 }}>
            {children}
        </VStack>
    </Flex>
)

const Heading = ({ title, sub }) => (
    <VStack spacing={1}>
        <Flex bg={'accent.subtle'} color={'accent.text'} rounded={'full'} padding={3}><LockKey size={26} weight={'duotone'} /></Flex>
        <Text as={'h1'} fontSize={'xl'} fontWeight={'bold'} color={'text.primary'}>{title}</Text>
        <Text fontSize={'sm'} color={'text.secondary'} textAlign={'center'}>{sub}</Text>
    </VStack>
)

// Still checking who is signed in; if that check failed, offer a retry instead of a blank page.
export const AdminSessionPending = ({ failed }) => {
    const dispatch = useDispatch()
    const [retrying, setRetrying] = useState(false)
    const retry = async () => { setRetrying(true); await dispatch(refreshSession()); setRetrying(false) }
    if (!failed) return (
        <Flex minHeight={'70vh'} alignItems={'center'} justifyContent={'center'}>
            <Meta title={'Admin | Ka Elton Furniture'} />
            <Spinner size={'lg'} color={'accent.text'} label={'Loading'} />
        </Flex>
    )
    return (
        <Card>
            <Heading title={'Couldn’t reach the shop'} sub={'Check your connection, then try again.'} />
            <Button textTransform={'none'} isLoading={retrying} onClick={retry}>Try again</Button>
        </Card>
    )
}

// Signed in, but not an admin.
export const NoAdminAccess = ({ email }) => {
    const dispatch = useDispatch()
    const leave = async () => { await dispatch(signOut()); dispatch(setProfile(null)) }
    return (
        <Card>
            <Heading title={'Admins only'} sub={`${email || 'This account'} doesn’t have admin access.`} />
            <Button textTransform={'none'} onClick={leave} whiteSpace={'normal'} height={'auto'} paddingY={3} paddingX={6}>Sign out and use an admin account</Button>
            <Button as={NextLink} href={'/'} variant={'ghost'} textTransform={'none'}>Back to the shop</Button>
        </Card>
    )
}

const AdminLogin = () => {
    const dispatch = useDispatch()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [show, setShow] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [notAdmin, setNotAdmin] = useState(false)

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setNotAdmin(false)
        if (!email.trim() || !password) return setError('Enter your email and password.')
        setLoading(true)
        try {
            // Checked before the site treats you as signed in, so a customer account
            // never lands in the admin screen; its session is closed straight away.
            const { profile } = await api('/api/auth/login', { method: 'POST', body: { email: email.trim(), password } })
            if (profile?.isAdmin) {
                dispatch(setProfile(profile)) // the page re-renders into the dashboard
            } else {
                await api('/api/auth/logout', { method: 'POST' }).catch(() => { })
                setNotAdmin(true)
                setPassword('')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card>
            <Heading title={'Admin sign in'} sub={'For shop staff only.'} />
            {notAdmin &&
                <Alert status={'warning'} rounded={'md'} fontSize={'sm'}>
                    <AlertIcon />That account doesn’t have admin access.
                </Alert>}
            <VStack as={'form'} onSubmit={submit} spacing={4} alignItems={'stretch'} noValidate>
                <FormControl>
                    <FormLabel fontSize={'sm'}>Email</FormLabel>
                    <Input type={'email'} autoComplete={'username'} value={email} onChange={e => setEmail(e.target.value)} />
                </FormControl>
                <FormControl isInvalid={!!error}>
                    <FormLabel fontSize={'sm'}>Password</FormLabel>
                    <InputGroup>
                        <Input type={show ? 'text' : 'password'} autoComplete={'current-password'} value={password}
                            onChange={e => setPassword(e.target.value)} />
                        <InputRightElement>
                            <IconButton size={'sm'} variant={'ghost'} aria-label={show ? 'Hide password' : 'Show password'}
                                icon={show ? <EyeClosed size={18} /> : <Eye size={18} />} onClick={() => setShow(s => !s)} />
                        </InputRightElement>
                    </InputGroup>
                    <FormErrorMessage>{error}</FormErrorMessage>
                </FormControl>
                <Button type={'submit'} isLoading={loading} textTransform={'none'}>Sign in</Button>
            </VStack>
            <Link as={NextLink} href={`/forgot-password${email.trim() ? `?email=${encodeURIComponent(email.trim())}` : ''}`}
                fontSize={'sm'} color={'accent.text'} textAlign={'center'}>
                Forgot password?
            </Link>
        </Card>
    )
}

export default AdminLogin
