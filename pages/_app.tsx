/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/prop-types */
import React, { ReactNode, useEffect } from 'react';
import '../styles/globals.css';
import Head from 'next/head';
import { AnimatePresence } from 'framer-motion';
import { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import * as gtag from '../src/lib/gtag';
import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from '../src/constants/site';

function MyApp({ Component, pageProps }: AppProps): ReactNode {
  const router = useRouter();
  // The static build renders the home page with asPath "/index"
  const path = router.asPath.split(/[?#]/)[0].replace(/\/index$/, '');
  const pageUrl = path === '/' || path === '' ? SITE_URL : `${SITE_URL}${path}`;

  useEffect(() => {
    const handleRouteChange = (url: URL) => {
      gtag.pageview(url);
    };
    router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="twitter:creator" content={TWITTER_HANDLE} />
        <meta name="twitter:site" content={TWITTER_HANDLE} />
        <meta name="twitter:card" content="summary_large_image" />

        {/* Keyed so a page can override them: Next only dedupes property= tags by key */}
        <link rel="canonical" href={pageUrl} key="canonical" />
        <meta property="og:url" content={pageUrl} key="og:url" />
        <meta property="og:site_name" content={SITE_NAME} key="og:site_name" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:type" content="profile" key="og:type" />
        <meta name="theme-color" content="#0e1526" />
      </Head>

      <AnimatePresence exitBeforeEnter>
        <Component {...pageProps} />
      </AnimatePresence>
    </>
  );
}

export default MyApp;
