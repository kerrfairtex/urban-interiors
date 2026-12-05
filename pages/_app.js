import { ChakraProvider } from '@chakra-ui/react'
import Layout from '../components/Layout'
// Headings and the name: Playfair Display, a classic serif. Everything else: Source Sans 3.
import '@fontsource/playfair-display/latin-500.css'
import '@fontsource/playfair-display/latin-600.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/latin-600-italic.css'
import '@fontsource/source-sans-3/latin-300.css'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-500.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/source-sans-3/latin-700.css'

import '../styles/globals.css'

import { theme } from '../styles/theme'
import { persistor, store } from '../store/store'
import { Provider } from 'react-redux'
import { Router } from 'next/router'
import Head from 'next/head'
import { ContentContext } from '../utils/content'
import NProgress from 'nprogress'

function MyApp({ Component, pageProps }) {
  NProgress.configure({ showSpinner: true });

  Router.events.on('routeChangeStart', () => {
    NProgress.start()
  });

  Router.events.on('routeChangeComplete', () => {
    NProgress.done();
  });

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