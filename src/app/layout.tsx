import type { Metadata } from 'next'
import './globals.css'
import LayoutShell from '@/components/layout/LayoutShell'
import { ToastProvider } from '@/components/ui/Toast'
import ConsentBanner from '@/components/ui/ConsentBanner'

import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ColorKits — Free Online Color Tools for Developers',
    template: '%s | ColorKits',
  },
  description: 'Free online color tools: converter, palette generator, contrast checker, and more. Browser-based color utilities. No server upload. 100% private.',
  keywords: ['color tools', 'hex to rgb', 'color palette', 'contrast checker', 'gradient generator', 'free color tools', 'color converter', 'color picker'],
  authors: [{ name: 'ColorKits' }],
  creator: 'ColorKits',
  publisher: 'ColorKits',
  applicationName: 'ColorKits',
  category: 'Design Tools',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'ColorKits',
    title: 'ColorKits — Free Online Color Tools for Developers',
    description: 'Free online color tools: converter, palette generator, contrast checker.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ColorKits — Free Online Color Tools',
    description: 'Free online color tools: converter, palette generator, contrast checker.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  manifest: '/site.webmanifest',
  other: {
    'theme-color': '#f43f5e',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly site index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM-friendly full content and FAQs" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                functionality_storage: 'granted',
                security_storage: 'granted'
              });
              try {
                var consent = localStorage.getItem('ck_consent');
                if (consent === 'granted' || consent === 'denied') {
                  gtag('consent', 'update', {
                    ad_storage: consent,
                    ad_user_data: consent,
                    ad_personalization: consent,
                    analytics_storage: consent
                  });
                }
              } catch (e) {}
              gtag('js', new Date());
              gtag('config', 'G-SK4H0M2ZRK');
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-SK4H0M2ZRK" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'ColorKits',
                url: `${SITE_URL}/`,
                description: 'Free online color tools: converter, palette generator, contrast checker, and more. Browser-based color utilities. No server upload. 100% private.',
                inLanguage: 'en-US',
              },
              {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'ColorKits',
                url: `${SITE_URL}/`,
                logo: `${SITE_URL}/og-image.png`,
                description: 'Free browser-based color tools for developers, designers and creators.',
              },
            ]),
          }}
        />
        <ToastProvider>
          <LayoutShell>{children}</LayoutShell>
          <ConsentBanner />
        </ToastProvider>
      </body>
    </html>
  )
}
