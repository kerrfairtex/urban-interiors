import { extendTheme } from '@chakra-ui/react';

// Light or dark follows the visitor's phone/computer setting until they pick one with
// the sun/moon button in the navbar (remembered in the browser).
const config = {
    initialColorMode: 'system',
    useSystemColorMode: false,
}

// Colours by role, each with a light and a dark value. Pages use these names instead of
// fixed colours, so they work in both modes.
const semanticTokens = {
    colors: {
        'bg.canvas': { default: 'white', _dark: '#111318' },
        'bg.surface': { default: 'white', _dark: '#1a1d24' },
        'bg.subtle': { default: 'gray.50', _dark: '#15181e' },
        'bg.muted': { default: 'gray.100', _dark: '#242832' },
        'bg.emphasis': { default: 'gray.200', _dark: '#2e333e' },
        // Light circles behind the black line-drawn empty-state pictures, in both modes.
        'bg.illustration': { default: 'gray.200', _dark: 'gray.300' },
        // Dark bands (footer, announcement bar) stay dark in both modes.
        'bg.inverse': { default: 'gray.900', _dark: '#08090c' },
        'text.primary': { default: 'gray.900', _dark: 'gray.50' },
        'text.body': { default: 'gray.700', _dark: 'gray.200' },
        'text.secondary': { default: 'gray.600', _dark: 'gray.300' },
        'text.muted': { default: 'gray.500', _dark: 'gray.400' },
        'accent.text': { default: 'gold.600', _dark: 'gold.300' },
        'accent.subtle': { default: 'gold.100', _dark: 'rgba(189, 138, 50, 0.2)' },
        'success.text': { default: 'green.700', _dark: 'green.300' },
        'danger.text': { default: 'red.600', _dark: 'red.300' },
        'danger.subtle': { default: 'red.50', _dark: 'rgba(245, 101, 101, 0.12)' },
        'danger.border': { default: 'red.200', _dark: 'red.800' },
        'border.default': { default: 'gray.200', _dark: 'whiteAlpha.200' },
        'border.strong': { default: 'gray.300', _dark: 'whiteAlpha.300' },
        // Chakra's own defaults (page background, text, borders) follow the same palette.
        'chakra-body-bg': { default: 'white', _dark: '#111318' },
        'chakra-body-text': { default: 'gray.800', _dark: 'gray.50' },
        'chakra-border-color': { default: 'gray.200', _dark: 'whiteAlpha.200' },
        'chakra-placeholder-color': { default: 'gray.500', _dark: 'gray.400' }
    }
}

export const theme = extendTheme({
    config,
    semanticTokens,
    styles: {
        global: {
            body: { bg: 'bg.canvas', color: 'text.primary' },
            // Black line-drawn category icons turn light in dark mode.
            '.chakra-ui-dark .line-icon': { filter: 'invert(1) brightness(0.9)' },
            // Page and section headings use the serif; product names and labels stay in the body font.
            'h1, h2': { fontFamily: 'heading', letterSpacing: '-0.01em' }
        }
    },
    fonts: {
        heading: `'Playfair Display', Georgia, 'Times New Roman', serif`,
        body: `'Source Sans 3', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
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
                // Big buttons get generous padding; size sm/xs ones (admin rows, chips) stay compact.
                'solid': ({ size }) => ({
                    borderRadius: 'md',
                    fontSize: size === 'xs' ? 'xs' : size === 'sm' ? 'sm' : 'md',
                    fontWeight: 'semibold',
                    bg: 'hsl(38, 58%, 47%)',
                    color: 'white',
                    paddingX: size === 'xs' ? 2 : size === 'sm' ? 3 : 12,
                    paddingY: size === 'xs' || size === 'sm' ? undefined : 6,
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
                        bg: 'bg.subtle',
                        transform: 'scale(0.95)'
                    },
                    _focus: {
                        boxShadow: '0 0 1px 4px hsl(38, 58%, 47%, 0.35)'
                    }
                }),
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
                        color: 'text.primary',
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