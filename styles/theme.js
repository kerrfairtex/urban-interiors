import { extendTheme, theme as base } from '@chakra-ui/react';

// Light or dark follows the visitor's phone/computer setting until they pick one with
// the sun/moon button in the navbar (remembered in the browser).
const config = {
    initialColorMode: 'system',
    useSystemColorMode: false,
}

// Colours by role, each with a light and a dark value. Pages use these names instead of
// fixed colours, so they work in both modes.
//
// The palette comes from the Ronda workshop itself: planed pine and shavings for the
// light surfaces, varnish umber for text, and the brushed silver of the tools and hardware
// for anything you can press. Dark mode is the shade under the corrugated roof.
const semanticTokens = {
    colors: {
        'bg.canvas': { default: 'white', _dark: '#17110C' },
        'bg.surface': { default: 'white', _dark: '#211912' },
        'bg.subtle': { default: '#FBF8F2', _dark: '#1C150F' },
        'bg.muted': { default: '#F3ECDF', _dark: '#2C221A' },
        'bg.emphasis': { default: '#E9DFCC', _dark: '#3A2E24' },
        // The planed-pine band behind the home page banner.
        'bg.pine': { default: '#F1E4CC', _dark: '#211912' },
        // Light circles behind the black line-drawn empty-state pictures, in both modes.
        'bg.illustration': { default: '#EDE3D1', _dark: '#D9CDB8' },
        // Dark bands (footer, announcement bar) stay dark in both modes.
        'bg.inverse': { default: '#2B1D14', _dark: '#0F0B07' },
        'text.primary': { default: '#2B1D14', _dark: '#F3EADB' },
        'text.body': { default: '#5A4636', _dark: '#DDD0BC' },
        'text.secondary': { default: '#6E5A49', _dark: '#C7B8A2' },
        'text.muted': { default: '#86725F', _dark: '#A8987F' },
        'text.onInverse': { default: '#F3EADB', _dark: '#F3EADB' },
        'text.onInverseMuted': { default: '#C7B8A2', _dark: '#A8987F' },
        // Silver for buttons (with umber text on them); a darker steel where the accent must
        // read on its own or carry white text: links, focus rings, the selected tab, badges,
        // the order timeline.
        'accent.button': { default: '#D3D7DD', _dark: '#C9CDD3' },
        'accent.buttonHover': { default: '#C2C7CE', _dark: '#B5BAC2' },
        'accent.buttonBorder': { default: '#AEB4BC', _dark: '#AEB4BC' },
        'accent.onButton': { default: '#2B1D14', _dark: '#2B1D14' },
        'accent.solid': { default: 'brand.600', _dark: 'brand.500' },
        'accent.solidHover': { default: 'brand.700', _dark: 'brand.400' },
        'accent.text': { default: 'brand.600', _dark: 'brand.200' },
        'accent.onInverse': { default: 'brand.200', _dark: 'brand.200' },
        'accent.subtle': { default: 'brand.50', _dark: 'rgba(205, 209, 215, 0.12)' },
        'success.text': { default: 'brand.700', _dark: 'brand.200' },
        'danger.text': { default: 'red.600', _dark: 'red.300' },
        'danger.subtle': { default: 'red.50', _dark: 'rgba(245, 101, 101, 0.12)' },
        'danger.border': { default: 'red.200', _dark: 'red.800' },
        'border.default': { default: '#E8DDCB', _dark: 'whiteAlpha.200' },
        'border.strong': { default: '#D6C6AB', _dark: 'whiteAlpha.300' },
        // Chakra's own defaults (page background, text, borders) follow the same palette.
        'chakra-body-bg': { default: 'white', _dark: '#17110C' },
        'chakra-body-text': { default: '#2B1D14', _dark: '#F3EADB' },
        'chakra-border-color': { default: '#E8DDCB', _dark: 'whiteAlpha.200' },
        'chakra-placeholder-color': { default: '#86725F', _dark: '#A8987F' }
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
            // Page and section headings use the slab; product names and labels stay in the text face.
            'h1, h2': { fontFamily: 'heading', fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.1 },
            // One clear focus ring for everything you can tab to.
            // (Text fields show focus with their own green border instead.)
            ':focus-visible:not(input, textarea, select)': { outline: '2px solid var(--chakra-colors-accent-solid)', outlineOffset: '2px' },
            '::selection': { background: 'var(--chakra-colors-brand-100)', color: '#2B1D14' }
        }
    },
    fonts: {
        // Zilla Slab: slab letters like the stamps on sawn lumber and painted shop signs.
        heading: `'Zilla Slab', Rockwell, 'Roboto Slab', Georgia, serif`,
        // Atkinson Hyperlegible: stays clear on small phones in bright light.
        body: `'Atkinson Hyperlegible', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
    },
    // Square-cut photos, slightly rounded controls, round chips.
    radii: {
        sm: '2px',
        md: '6px',
        lg: '8px',
        xl: '10px',
        '2xl': '12px'
    },
    colors: {
        // Silver to steel. 200 is the silver itself (also text on the dark footer and in dark
        // mode); 500 and 600 are steel, dark enough for white text (AA) and for links on white.
        brand: {
            50: '#F4F5F7',
            100: '#E6E8EC',
            200: '#CDD1D7',
            300: '#B0B6BE',
            400: '#8E959F',
            500: '#6B737E',
            600: '#555C66',
            700: '#434950',
            800: '#31363C',
            900: '#212428'
        }
    },
    components: {
        Button: {
            baseStyle: {
                fontWeight: 'bold',
                borderRadius: 'md',
                _focusVisible: { boxShadow: 'none', outline: '2px solid', outlineColor: 'accent.solid', outlineOffset: '2px' }
            },
            variants: {
                // The brand button. Big ones get generous padding; size sm/xs ones (admin rows,
                // chips) stay compact. A button given its own colorScheme (red for delete, …)
                // keeps Chakra's look in that colour.
                'solid': (props) => {
                    const { size, colorScheme } = props
                    if (colorScheme && colorScheme !== 'gray') return base.components.Button.variants.solid(props)
                    return {
                        fontSize: size === 'xs' ? 'xs' : size === 'sm' ? 'sm' : 'md',
                        // Brushed silver: a light sheen at the top, umber lettering.
                        bg: 'accent.button',
                        bgImage: 'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 60%)',
                        color: 'accent.onButton',
                        border: '1px solid',
                        borderColor: 'accent.buttonBorder',
                        paddingX: size === 'xs' ? 2 : size === 'sm' ? 3 : 8,
                        paddingY: size === 'xs' || size === 'sm' ? undefined : 6,
                        textAlign: 'center',
                        _hover: {
                            bg: 'accent.buttonHover',
                            _disabled: { bg: 'accent.button' }
                        },
                        _active: { bg: 'accent.buttonHover', transform: 'translateY(1px)' }
                    }
                },
                // Quieter companion to solid: an umber outline.
                'secondary': {
                    fontSize: 'sm',
                    bg: 'transparent',
                    color: 'text.primary',
                    border: '1.5px solid',
                    borderColor: 'text.primary',
                    paddingX: 6,
                    textAlign: 'center',
                    _hover: { bg: 'bg.muted' },
                    _active: { transform: 'translateY(1px)' }
                },
                // Low-key bordered button for secondary actions in a row (wishlist, share, call…).
                'quiet': {
                    fontSize: 'sm',
                    bg: 'transparent',
                    color: 'text.primary',
                    borderWidth: '1px',
                    borderColor: 'border.strong',
                    _hover: { bg: 'bg.muted', borderColor: 'text.muted' },
                    _active: { transform: 'translateY(1px)' }
                },
                'ghost': {
                    fontWeight: 'bold',
                    fontSize: 'sm',
                    _hover: {
                        color: 'accent.text',
                        bg: 'transparent'
                    },
                    _active: {
                        bg: 'transparent'
                    }
                }
            }
        },
        Tabs: {
            defaultProps: { colorScheme: 'brand' }
        },
        Input: {
            defaultProps: { focusBorderColor: 'accent.solid' }
        },
        Textarea: {
            defaultProps: { focusBorderColor: 'accent.solid' }
        },
        Select: {
            defaultProps: { focusBorderColor: 'accent.solid' }
        },
        Checkbox: {
            defaultProps: { colorScheme: 'brand' }
        },
        Switch: {
            defaultProps: { colorScheme: 'brand' }
        },
        Radio: {
            defaultProps: { colorScheme: 'brand' }
        },
        Heading: {
            baseStyle: { fontWeight: 700, color: 'text.primary' }
        }
    }
})
