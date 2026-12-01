// Sun/moon button that switches between light and dark mode (remembered in the browser).
// Both icons are rendered and CSS shows the right one, so the server and browser agree.
import { Box, IconButton, Tooltip, useColorMode } from '@chakra-ui/react'
import { Moon, Sun } from 'phosphor-react'

const ThemeToggle = (props) => {
    const { toggleColorMode } = useColorMode()
    return (
        <Tooltip hasArrow label={'Light or dark mode'} placement={'bottom'}>
            <IconButton
                aria-label={'Switch between light and dark mode'}
                bg={'accent.subtle'}
                color={'text.primary'}
                variant={'ghost'}
                _hover={{ color: 'gold.500' }}
                onClick={toggleColorMode}
                icon={<>
                    <Box as={'span'} display={'inline-flex'} _dark={{ display: 'none' }}><Moon size={22} /></Box>
                    <Box as={'span'} display={'none'} _dark={{ display: 'inline-flex' }}><Sun size={22} /></Box>
                </>}
                {...props} />
        </Tooltip>
    )
}

export default ThemeToggle
