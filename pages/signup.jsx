import { Box, Button, Flex, IconButton, Input, InputGroup, InputRightElement, Link, Text, VStack } from '@chakra-ui/react'
import Image from 'next/image'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { Eye, EyeClosed } from 'phosphor-react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { signup } from '../store/sessionReducer'

import { motion } from 'framer-motion'

import sofa from '../public/sofa.png'
import { SignupValidation } from '../utils/validate'
import Meta from '../components/meta/Meta'
import { authHref, authReason, safeNext } from '../utils/authReturn'

const imagePaneVariant = {
    fromTop: {
        y: '-100vh'
    },
    toBottom: {
        y: 0,
        transition: { delay: 0.5, type: 'spring', stiffness: 100 }
    }
}

const formPaneVariant = {
    fromRight: {
        x: '150vw'
    },
    toLeft: {
        x: 0,
        transition: { delay: 0.8, type: 'spring', stiffness: 30, damping: 8 }
    }
}

const Login = () => {
    const [authErr, setAuthErr] = useState('')
    const [loading, setLoading] = useState(false)
    const [show, setShow] = useState(false)
    const [userData, setUserData] = useState({
        fullname: '',
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState({})
    const router = useRouter()
    const dispatch = useDispatch()
    // Where to go after signing in, and why the visitor was sent here (see utils/authReturn).
    const next = safeNext(router.query.next)
    const reason = authReason(router.query.reason)

    const handleFormChange = (e) => {
        const { name, value } = e.target
        setUserData(data => ({ ...data, [name]: value }))
    }
    const handleShowClick = () => setShow(prev => !prev)

    const signUpWithEmail = ({ fullname, email, password }) => {
        setLoading(true)
        setAuthErr('')
        setErrors({})

        dispatch(signup(fullname, email, password))
            .then(() => {
                setLoading(false)
                router.replace(next || '/')
            })
            .catch((err) => {
                setLoading(false)
                setAuthErr(err.message)
            })
    }

    return (
        <Flex
            w={'full'}
            minH={{ base: 'auto', lg: '100vh' }}
            overflow={'hidden'}>

            <Flex
                w={'60%'}
                h={'100vh'}
                bgColor={'accent.solid'}
                display={{base: 'none', lg: 'flex'}}>

                <Flex
                    as={motion.div}
                    w={'full'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    flexDirection={'column'}
                    variants={imagePaneVariant}
                    initial={'fromTop'}
                    animate={'toBottom'}>
                    <Image src={sofa} alt={''} />

                    <Text
                        fontSize={'5xl'}
                        fontWeight={'extrabold'}
                        textAlign={'center'}
                        textColor={'white'}>
                        Hello There!
                    </Text>

                    <Text
                        textColor={'white'}
                        fontWeight={'normal'}
                        fontSize={'sm'}>
                        Please create an account
                    </Text>
                </Flex>

            </Flex>

            <Flex
                w={{base: '100%', lg: '40%'}}
                minH={{ base: 'auto', lg: '100vh' }}
                justifyContent={'center'}
                alignItems={'center'}>

                <Flex
                    as={motion.div}
                    paddingX={4}
                    paddingY={12}
                    spacing={4}
                    flexDirection={'column'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    width={{base: '85%', md: '70%', lg: '70%'}}
                    variants={formPaneVariant}
                    initial={'fromRight'}
                    animate={'toLeft'}>
                    <Meta title={'Signup | Ka Elton Furniture'} />

                    <Text
                        as={'h1'}
                        fontSize={{base: '3xl', lg: '4xl'}}
                        fontWeight={'extrabold'}
                        textAlign={'center'}
                        textColor={'text.primary'}>
                        Create Account
                    </Text>

                    {reason &&
                        <Text fontSize={'sm'} color={'text.secondary'} textAlign={'center'} marginTop={1}>
                            Create an account {reason}.
                        </Text>}

                    <Text
                        textColor={'danger.text'}
                        fontWeight={'light'}
                        fontSize={'sm'}
                        textAlign={'center'}>
                        {authErr}
                    </Text>

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={4}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Fullname
                        </Text>

                        <Input
                            name={'fullname'}
                            placeholder={'Awesome User'}
                            value={userData.fullname}
                            _placeholder={{ fontSize: 'sm' }}
                            focusBorderColor={'accent.solid'}
                            _focus={{ transform: 'scale(1.01)' }}
                            size={'md'}
                            onChange={handleFormChange} />

                        {errors.fullname &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.fullname}
                            </Text>
                        }
                    </VStack>

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={4}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Email
                        </Text>

                        <Input
                            name={'email'}
                            placeholder={'user@mail.com'}
                            _placeholder={{ fontSize: 'sm' }}
                            value={userData.email}
                            focusBorderColor={'accent.solid'}
                            _focus={{ transform: 'scale(1.01)' }}
                            size={'md'}
                            onChange={handleFormChange} />

                        {errors.email &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.email}
                            </Text>
                        }
                    </VStack>

                    <VStack
                        width={'full'}
                        alignItems={'start'}
                        marginTop={4}
                        spacing={'2px'}>
                        <Text
                            textColor={'text.primary'}
                            fontWeight={'medium'}
                            fontSize={'sm'}>
                            Password
                        </Text>

                        <InputGroup
                            size={'md'}>
                            <Input
                                name={'password'}
                                placeholder={'Password (min 8 characters)'}
                                _placeholder={{ fontSize: 'sm' }}
                                value={userData.password}
                                focusBorderColor={'accent.solid'}
                                type={show ? 'text' : 'password'}
                                onChange={handleFormChange}
                                _focus={{ transform: 'scale(1.01)' }}
                            />
                            <InputRightElement>
                                <IconButton aria-label={show ? 'Hide password' : 'Show password'} variant={'ghost'} onClick={handleShowClick}
                                    icon={
                                        show ? <Eye color={'text.primary'} size={20} weight={'regular'} /> : <EyeClosed color={'text.primary'} size={20} weight={'regular'} />
                                    }>
                                </IconButton>
                            </InputRightElement>
                        </InputGroup>

                        {errors.password &&
                            <Text
                                textColor={'danger.text'}
                                fontWeight={'light'}
                                fontSize={'xs'}>
                                {errors.password}
                            </Text>
                        }
                    </VStack>

                    <Button
                        isLoading={loading}
                        loadingText={'Please wait'}
                        variant={'solid'}
                        width={'full'}
                        marginTop={6}
                        paddingY={5}
                        onClick={(e) => {
                            e.preventDefault();
                            let errors = SignupValidation(userData.fullname.trim(), userData.email.trim(), userData.password)
                            if (Object.keys(errors).length === 0) {
                                signUpWithEmail(
                                    {
                                        fullname: userData.fullname.trim(),
                                        email: userData.email.trim(),
                                        password: userData.password
                                    }
                                )
                            } else {
                                setErrors(errors);
                            }
                        }}>
                        Sign up
                    </Button>

                    <Text fontSize={'xs'} color={'text.secondary'} textAlign={'center'} marginTop={3}>
                        By creating an account you agree to our{' '}
                        <Link as={NextLink} href={'/terms'} color={'accent.text'} textDecoration={'underline'}>Terms</Link> and{' '}
                        <Link as={NextLink} href={'/privacy'} color={'accent.text'} textDecoration={'underline'}>Privacy Policy</Link>.
                    </Text>

                    <Text
                        fontWeight={'normal'}
                        fontSize={'sm'}
                        marginY={1}
                        textColor={'text.primary'}>
                        {"Already have an account? "}
                        <Text
                            as={'button'}
                            type={'button'}
                            display={'inline-flex'}
                            alignItems={'center'}
                            minH={'44px'}
                            paddingX={1}
                            color={'accent.text'}
                            fontWeight={'bold'}
                            textDecoration={'underline'}
                            onClick={() => router.replace(authHref('login', { next, reason: router.query.reason }))}>
                            Login
                        </Text>
                    </Text>

                </Flex>

            </Flex>
        </Flex>
    )
}

export default Login