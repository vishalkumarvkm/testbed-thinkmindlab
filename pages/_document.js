import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="ThinkMindLabs MVP Test Environment. Access and evaluate AI agents, voice platforms, and intelligent applications." />
        <meta property="og:title" content="Testbed — ThinkMindLabs MVP Environment" />
        <meta property="og:description" content="Secure demo environment for evaluating ThinkMindLabs AI applications." />
        <meta property="og:url" content="https://testbed.thinkmindlabs.com" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Testbed — ThinkMindLabs MVP Environment" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
