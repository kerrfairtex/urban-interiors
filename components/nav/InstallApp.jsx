// "Install the app" in the menu: one tap on Android and desktop Chrome/Edge; the Add to Home
// Screen steps on iPhone and iPad. Hidden once running as the app, or where it can't install.
import { Box, Button, HStack, Text } from '@chakra-ui/react'
import { DeviceMobile, Export } from 'phosphor-react'
import { useState } from 'react'

import { useInstallApp } from '../../utils/installApp'

const InstallApp = () => {
    const { canInstall, iosSteps, install } = useInstallApp()
    const [showSteps, setShowSteps] = useState(false)
    if (!canInstall && !iosSteps) return null

    return (
        <Box w={'full'} borderWidth={'1px'} borderColor={'border.default'} rounded={'lg'} padding={3} bg={'bg.subtle'}>
            <HStack spacing={3} alignItems={'center'}>
                <DeviceMobile size={28} weight={'light'} aria-hidden />
                <Box flex={1}>
                    <Text fontWeight={'bold'} fontSize={'sm'}>Get the Ka Elton app</Text>
                    <Text fontSize={'xs'} color={'text.secondary'}>Opens from your home screen, full screen.</Text>
                </Box>
                <Button size={'sm'} textTransform={'none'} flexShrink={0}
                    onClick={canInstall ? install : () => setShowSteps(s => !s)}>
                    {canInstall ? 'Install' : showSteps ? 'Hide' : 'How'}
                </Button>
            </HStack>
            {iosSteps && showSteps &&
                <Box as={'ol'} fontSize={'sm'} color={'text.body'} marginTop={3} paddingLeft={5} sx={{ li: { marginBottom: 1 } }}>
                    <li>
                        Tap <Export size={16} style={{ display: 'inline', verticalAlign: '-3px' }} aria-label={'Share'} /> Share
                        in Safari’s toolbar.
                    </li>
                    <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
                    <li>Tap <b>Add</b>. Ka Elton is now on your home screen.</li>
                </Box>}
        </Box>
    )
}

export default InstallApp
