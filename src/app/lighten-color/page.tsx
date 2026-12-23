import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Lighten Color - Free Online Color Tool',
  description: 'Lighten any color by a specified percentage amount. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/lighten-color/' },
  keywords: ['lighten color', 'lighten color tool', 'lighten color online', 'lighten color color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lighten-color/',
    title: 'Lighten Color - Free Online Color Tool | ColorKits',
    description: 'Lighten any color by a specified percentage amount.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Lighten Color - Free Online Color Tool | ColorKits',
    description: 'Lighten any color by a specified percentage amount.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
