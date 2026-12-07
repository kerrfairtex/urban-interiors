// Shared layout for the Terms and Privacy pages: title, last-updated date, a short
// contents list and numbered sections. Contact details come from the admin's Site content.
import { Box, Divider, Link, ListItem, OrderedList, Text, UnorderedList, VStack } from '@chakra-ui/react'
import NextLink from 'next/link'
import Meta from '../meta/Meta'
import { contactLinks, useContent } from '../../utils/content'

export const P = (props) => <Text fontSize={'md'} lineHeight={1.75} color={'text.primary'} {...props} />
export const List = ({ items }) => (
    <UnorderedList spacing={2} paddingLeft={2} lineHeight={1.7}>
        {items.map((item, i) => <ListItem key={i}>{item}</ListItem>)}
    </UnorderedList>
)
export const A = ({ href, children }) => <Link as={NextLink} href={href} color={'accent.text'} textDecoration={'underline'}>{children}</Link>

// How to reach the shop, from the editable contact details.
export const ContactBlock = () => {
    const biz = contactLinks(useContent())
    return (
        <Box borderWidth={1} rounded={'md'} padding={4} bg={'bg.muted'} fontSize={'sm'} lineHeight={1.8}>
            <Text fontWeight={'semibold'}>Ka Elton Furniture</Text>
            <Text>{biz.address}</Text>
            <Text>Phone: <Link href={biz.tel} color={'accent.text'}>{biz.phone}</Link></Text>
            {biz.email && <Text>Email: <Link href={`mailto:${biz.email}`} color={'accent.text'}>{biz.email}</Link></Text>}
            <Text>Messenger: <Link href={biz.messengerLink} color={'accent.text'} isExternal>{biz.messengerLink.replace('https://', '')}</Link></Text>
            <Text>Or use the <A href={'/contact'}>Contact page</A>.</Text>
        </Box>
    )
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const LegalPage = ({ title, description, updated, intro, sections, other }) => (
    <Box width={'full'} paddingX={{ base: 5, md: 12 }} paddingY={{ base: 8, md: 12 }}>
        <Meta title={`${title} | Ka Elton Furniture`} description={description} />
        <VStack as={'article'} alignItems={'stretch'} spacing={6} maxWidth={'3xl'} marginX={'auto'}>
            <Box>
                <Text as={'h1'} fontSize={{ base: '3xl', md: '4xl' }} fontWeight={'semibold'} color={'text.primary'}>{title}</Text>
                <Text fontSize={'sm'} color={'text.secondary'} marginTop={1}>Last updated {updated}</Text>
            </Box>
            {intro}
            <Box as={'nav'} aria-label={'On this page'} borderLeftWidth={3} borderColor={'accent.solid'} paddingLeft={4}>
                <Text fontSize={'sm'} fontWeight={'semibold'} marginBottom={1}>On this page</Text>
                <OrderedList fontSize={'sm'} spacing={0.5}>
                    {sections.map(s => <ListItem key={s.title}><Link href={`#${slug(s.title)}`} color={'accent.text'}>{s.title}</Link></ListItem>)}
                </OrderedList>
            </Box>
            {sections.map((s, i) => (
                <VStack as={'section'} key={s.title} id={slug(s.title)} alignItems={'stretch'} spacing={3} scrollMarginTop={'100px'}>
                    <Text as={'h2'} fontSize={'xl'} fontWeight={'bold'} color={'text.primary'}>{i + 1}. {s.title}</Text>
                    {s.body}
                </VStack>
            ))}
            <Divider />
            <Text fontSize={'sm'} color={'text.secondary'}>{other}</Text>
        </VStack>
    </Box>
)

export default LegalPage
