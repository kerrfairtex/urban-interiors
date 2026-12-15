import { ColorModeScript } from '@chakra-ui/react'
import NextDocument, { Html, Head, Main, NextScript } from 'next/document'
import { theme } from '../styles/theme'

export default class Document extends NextDocument {
    render() {
        return (
            <Html lang='en'>
                <Head>
                    {/* Installable app: name, icons and colours for the home-screen app (see public/manifest.webmanifest). */}
                    <link rel='manifest' href='/manifest.webmanifest' />
                    <link rel='icon' href='/favicon.ico' sizes='any' />
                    <link rel='apple-touch-icon' href='/icons/apple-touch-icon.png' />
                    <meta name='application-name' content='Ka Elton' />
                    <meta name='apple-mobile-web-app-capable' content='yes' />
                    <meta name='mobile-web-app-capable' content='yes' />
                    <meta name='apple-mobile-web-app-title' content='Ka Elton' />
                    <meta name='apple-mobile-web-app-status-bar-style' content='default' />
                    {/* The phone's status bar matches the header in light and dark mode. */}
                    <meta name='theme-color' media='(prefers-color-scheme: light)' content='#FFFFFF' />
                    <meta name='theme-color' media='(prefers-color-scheme: dark)' content='#211912' />
                </Head>
                <body>
                    <ColorModeScript initialColorMode={theme.config.initialColorMode} />
                    <Main />
                    <NextScript />
                </body>
            </Html>
        )
    }
}