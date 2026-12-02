// Small centered card used by the forgot / reset password pages.
import { Flex, Text, VStack } from '@chakra-ui/react'
import { Key } from 'phosphor-react'
import Meta from '../meta/Meta'

const AuthCard = ({ title, sub, children }) => (
    <Flex minHeight={'70vh'} alignItems={'center'} justifyContent={'center'} paddingX={4} paddingY={12}>
        <Meta title={`${title} | Ka Elton Furniture`} />
        <VStack as={'section'} width={'full'} maxWidth={'sm'} spacing={5} alignItems={'stretch'}
            borderWidth={1} rounded={'lg'} bg={'bg.surface'} padding={{ base: 6, md: 8 }}>
            <VStack spacing={1}>
                <Flex bg={'accent.subtle'} color={'accent.text'} rounded={'full'} padding={3}><Key size={26} weight={'duotone'} /></Flex>
                <Text as={'h1'} fontSize={'xl'} fontWeight={'bold'} color={'text.primary'}>{title}</Text>
                {sub && <Text fontSize={'sm'} color={'text.secondary'} textAlign={'center'}>{sub}</Text>}
            </VStack>
            {children}
        </VStack>
    </Flex>
)

export default AuthCard
