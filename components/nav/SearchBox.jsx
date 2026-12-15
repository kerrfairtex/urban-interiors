// The store search, used twice in the Navbar (wide screens and phones): searches as you
// type and lists matching pieces under the box.
import { Box, Button, Flex, Input, InputGroup, InputLeftElement, InputRightElement, Spinner, Text } from '@chakra-ui/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { MagnifyingGlass } from 'phosphor-react'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { searchProducts } from '../../store/searchReducer'

// How long to wait after the last key before searching.
const TYPING_PAUSE_MS = 400

const SearchBox = ({ buttonProps, autoFocus, ...groupProps }) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const [term, setTerm] = useState('')
    const [open, setOpen] = useState(false)
    const timer = useRef(null)
    const { isFetching, data } = useSelector((state) => state.search)

    const search = (q) => {
        clearTimeout(timer.current)
        const query = q.toLowerCase().trim()
        if (query.length > 1) dispatch(searchProducts(query))
    }

    useEffect(() => () => clearTimeout(timer.current), [])

    const onChange = (e) => {
        const value = e.target.value
        const changed = value.trim() !== term.trim()
        setTerm(value)
        // Only the last pause in typing searches; earlier keystrokes are cancelled.
        clearTimeout(timer.current)
        if (changed && value.trim().length > 1) timer.current = setTimeout(() => search(value), TYPING_PAUSE_MS)
    }

    const openProduct = (p) => {
        setTerm('')
        setOpen(false)
        localStorage.setItem('PRODUCT_REF', p.pid)
        router.push(`/${p.category}/${p.pid}`)
    }

    return (
        <InputGroup size={'lg'} {...groupProps}>
            <InputLeftElement>
                <MagnifyingGlass size={20} weight={'regular'} />
            </InputLeftElement>
            <Input
                placeholder={'Search entire store here'}
                autoFocus={autoFocus}
                fontSize={{ base: 'md', md: 'sm' }}
                _placeholder={{ fontSize: { base: 'md', md: 'sm' } }}
                focusBorderColor={'accent.solid'}
                variant={'filled'}
                value={term}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                onKeyDown={(e) => { if (e.key === 'Enter') search(term) }}
                onChange={onChange}
            />
            <InputRightElement {...buttonProps.wrapper}>
                <Button size={'sm'} paddingY={'5'} {...buttonProps.button} onClick={() => search(term)}>
                    Search
                </Button>
            </InputRightElement>

            {open &&
                <Box
                    bg={'bg.emphasis'}
                    rounded={'md'}
                    maxH={'70vh'}
                    // Keeps the box focused while a result is pressed, so the list stays open
                    // until the click lands (the list closes when the box loses focus).
                    onMouseDown={(e) => e.preventDefault()}>
                    {isFetching
                        ? <Flex px={3} py={2} justifyContent={'center'} alignItems={'center'}><Spinner /></Flex>
                        : data?.map((p) => (
                            <Flex
                                key={p.pid}
                                px={3}
                                py={2}
                                alignItems={'center'}
                                w={'full'}
                                _hover={{ cursor: 'pointer' }}
                                onClick={() => openProduct(p)}>
                                <Box boxSize={'50px'} rounded={'lg'} position={'relative'} overflow={'hidden'} mr={3} flexShrink={0}>
                                    <Image src={p.images[0]} alt={''} fill sizes={'50px'} />
                                </Box>
                                <Text fontWeight={'normal'} fontSize={'sm'}>{p.productName}</Text>
                            </Flex>
                        ))}
                </Box>}
        </InputGroup>
    )
}

export default SearchBox
