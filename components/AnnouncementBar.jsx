// A one-line message across the top of every page, set in admin (Settings → Site content).
import { Box, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { useContent } from '../utils/content'

const AnnouncementBar = () => {
    const { announcement } = useContent()
    if (!announcement.text) return null
    const inner = (
        <Text fontSize={{ base: 'xs', md: 'sm' }} fontWeight={'medium'} textAlign={'center'}>
            {announcement.text}
            {announcement.link && <Text as={'span'} textDecoration={'underline'} marginStart={2}>Learn more</Text>}
        </Text>
    )
    return (
        <Box bg={'bg.inverse'} color={'white'} paddingX={4} paddingY={2} role={'region'} aria-label={'Announcement'}>
            {announcement.link
                ? announcement.link.startsWith('/')
                    ? <Link href={announcement.link}>{inner}</Link>
                    : <a href={announcement.link} target={'_blank'} rel={'noreferrer'}>{inner}</a>
                : inner}
        </Box>
    )
}

export default AnnouncementBar
