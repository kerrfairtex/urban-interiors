import { extendTheme } from '@chakra-ui/react';

const config = {
    initialColorMode: 'light',
    useSystemColorMode: false,
}

export const theme = extendTheme({
    config,
    fonts: {
        body: `'Plus Jakarta Sans', sans-serif`,
    },
    colors: {
        // Brand gold. 500 is the original; the other steps were missing, so gold.100/600 etc.
        // used around the site rendered without colour. 600+ pass contrast for text on white.
        gold: {
            50: 'hsl(38, 60%, 96%)',
            100: 'hsl(38, 60%, 90%)',
            200: 'hsl(38, 58%, 80%)',
            300: 'hsl(38, 58%, 68%)',
            400: 'hsl(38, 58%, 57%)',
            500: 'hsl(38, 58%, 47%)',
            600: 'hsl(38, 62%, 36%)',
            700: 'hsl(38, 62%, 30%)',
            800: 'hsl(38, 64%, 24%)',
            900: 'hsl(38, 66%, 18%)'
        },
        accent: {
            500: '#3265BD'
        }
    },
    components: {
        Button: {
            variants: {
                'solid': {
                    borderRadius: 'md',
                    fontSize: 'md',
                    fontWeight: 'semibold',
                    bg: 'hsl(38, 58%, 47%)',
                    color: 'white',
                    paddingX: 12,
                    paddingY: 6,
                    textAlign: 'center',
                    border: '1px',
                    borderColor: 'gold.500',
                    shadow: 'lg',
                    _hover: {
                        cursor: 'pointer',
                        bg: 'transparent',
                        color: 'gold.500',
                    },
                    _active: {
                        bg: 'gray.50',
                        transform: 'scale(0.95)'
                    },
                    _focus: {
                        boxShadow: '0 0 1px 4px hsl(38, 58%, 47%, 0.35)'
                    }
                },
                'secondary': {
                    fontWeight: 'normal',
                    fontSize: 'xs',
                    bg: 'hsla(38, 58%, 47%, 0.95)',
                    color: 'white',
                    paddingX: 12,
                    borderColor: 'hsla(38, 58%, 47%)',
                    textAlign: 'center',
                    _hover: {
                        cursor: 'pointer',
                        bg: 'transparent',
                        color: 'black',
                        border: '1px',
                        borderColor: 'hsla(38, 58%, 47%)'
                    },
                    _active: {
                        transform: 'scale(0.95)'
                    }
                },
                'ghost': {
                    fontWeight: 'medium',
                    fontSize: 'sm',
                    textTransform: 'uppercase',
                    transition: 'all .2s',
                    _hover: {
                        cursor: 'pointer',
                        color: 'gold.500',
                        bg: 'transparent'
                    },
                    _active: {
                        bg: 'transparent'
                    }
                }
            }
        }
    }
})