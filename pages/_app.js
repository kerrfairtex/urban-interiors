import { ChakraProvider } from '@chakra-ui/react'
import Layout from '../components/Layout'
// Headings and the name: Zilla Slab. Everything else: Atkinson Hyperlegible.
import '@fontsource/zilla-slab/latin-600.css'
import '@fontsource/zilla-slab/latin-700.css'
import '@fontsource/atkinson-hyperlegible/latin-400.css'
import '@fontsource/atkinson-hyperlegible/latin-400-italic.css'
import '@fontsource/atkinson-hyperlegible/latin-700.css'

import '../styles/globals.css'

import { theme } from '../styles/theme'
import { persistor, store } from '../store/store'
import { Provider } from 'react-redux'
import { Router } from 'next/router'
import Head from 'next/head'
import { ContentContext } from '../utils/content'
import NProgress from 'nprogress'
import { useEffect } from 'react'
import { initInstallPrompt } from '../utils/installApp'

function MyApp({ Component, pageProps }) {
  // Top loading bar while moving between pages. Set up once (not on every render), and
  // also stopped when a page change is cancelled or fails, so it never stays stuck.
  useEffect(() => {
    NProgress.configure({ showSpinner: true })
    const start = () => NProgress.start()
    const done = () => NProgress.done()
    Router.events.on('routeChangeStart', start)
    Router.events.on('routeChangeComplete', done)
    Router.events.on('routeChangeError', done)
    return () => {
      Router.events.off('routeChangeStart', start)
      Router.events.off('routeChangeComplete', done)
      Router.events.off('routeChangeError', done)
    }
  }, [])

  // The installable app: the service worker (public/sw.js) and the install offer for the menu.
  // Only on the live build, so local development always loads fresh files.
  useEffect(() => {
    initInstallPrompt()
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(e => console.error('Service worker:', e.message))
    }
  }, [])

  return (
    <>
      <Head>
        <link rel='stylesheet' href='https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.css' integrity='sha512-42kB9yDlYiCEfx2xVwq0q7hT4uf26FUgSIZBK8uiaEnTdShXjwr8Ip1V4xGJMg3mHkUt9nNuTDxunHF0/EgxLQ==' crossOrigin='anonymous' referrerPolicy='no-referrer' />
        {pageProps.og && <>
          <meta property='og:type' content='product' />
          <meta property='og:site_name' content='Ka Elton Furniture' />
          <meta property='og:title' content={pageProps.og.title} />
          <meta property='og:description' content={pageProps.og.description} />
          <meta property='og:url' content={pageProps.og.url} />
          {pageProps.og.image && <meta property='og:image' content={pageProps.og.image} />}
          <meta name='twitter:card' content='summary_large_image' />
        </>}
        {pageProps.jsonLd && <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: pageProps.jsonLd }} />}
      </Head>
      <ContentContext.Provider value={pageProps.content || null}>
      <Provider store={store}>
        <ChakraProvider theme={theme}>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </ChakraProvider>
      </Provider>
      </ContentContext.Provider>
    </>
  )
}

export default MyApp