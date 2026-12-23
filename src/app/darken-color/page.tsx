import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Darken Color - Free Online Color Tool',
  description: 'Darken any color by a specified percentage amount. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/darken-color/' },
  keywords: ['darken color', 'darken color tool', 'darken color online', 'darken color color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/darken-color/',
    title: 'Darken Color - Free Online Color Tool | ColorKits',
    description: 'Darken any color by a specified percentage amount.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Darken Color - Free Online Color Tool | ColorKits',
    description: 'Darken any color by a specified percentage amount.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
