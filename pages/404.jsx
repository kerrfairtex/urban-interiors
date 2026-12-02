// Shown for any address that doesn't exist (Next.js sends a real 404 status with it).
import { Button, Flex, Text, Wrap, WrapItem } from '@chakra-ui/react'
import Image from 'next/image'
import NextLink from 'next/link'

import Meta from '../components/meta/Meta'
import noProduct from '../public/no_product.png'
import { useCategories } from '../utils/categories'

const NotFound = () => {
    const categories = useCategories()

    return (
        <Flex as={'section'} flexDirection={'column'} alignItems={'center'} textAlign={'center'} paddingX={6} paddingY={{ base: 12, lg: 20 }}>
            <Meta title={'Page not found | Ka Elton Furniture'} />
            <Flex bg={'bg.illustration'} rounded={'full'} padding={6} marginBottom={6}>
                <Image src={noProduct} alt={''} width={120} height={120} className={'line-icon'} />
            </Flex>
            <Text as={'h1'} fontSize={{ base: '2xl', lg: '3xl' }} fontWeight={'bold'} color={'text.primary'}>
                Page not found
            </Text>
            <Text color={'text.secondary'} maxWidth={'md'} marginTop={2}>
                This page doesn’t exist or has moved. The link may be old or mistyped.
            </Text>

            <Wrap justify={'center'} spacing={3} marginTop={8}>
                <WrapItem><Button as={NextLink} href={'/products'} textTransform={'none'}>Shop all furniture</Button></WrapItem>
                <WrapItem><Button as={NextLink} href={'/'} variant={'ghost'} borderWidth={1} textTransform={'none'}>Home</Button></WrapItem>
                <WrapItem><Button as={NextLink} href={'/contact'} variant={'ghost'} borderWidth={1} textTransform={'none'}>Contact us</Button></WrapItem>
            </Wrap>

            {categories?.length > 0 &&
                <>
                    <Text fontSize={'sm'} color={'text.muted'} marginTop={10} marginBottom={3}>Or browse a category</Text>
                    <Wrap justify={'center'} spacing={2} maxWidth={'2xl'}>
                        {categories.map(c => (
                            <WrapItem key={c.slug}>
                                <Button as={NextLink} href={`/${c.slug}`} size={'sm'} variant={'ghost'} borderWidth={1} rounded={'full'} textTransform={'none'} fontWeight={'normal'}>
                                    {c.title}
                                </Button>
                            </WrapItem>
                        ))}
                    </Wrap>
                </>}
        </Flex>
    )
}

export default NotFound
