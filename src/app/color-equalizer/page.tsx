import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Equalizer - Free Online Color Tool',
  description: 'Fine-tune individual color channels with an equalizer interface. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/color-equalizer/' },
  keywords: ['color equalizer', 'color equalizer tool', 'color equalizer online', 'color equalizer color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-equalizer/',
    title: 'Color Equalizer - Free Online Color Tool | ColorKits',
    description: 'Fine-tune individual color channels with an equalizer interface.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Equalizer - Free Online Color Tool | ColorKits',
    description: 'Fine-tune individual color channels with an equalizer interface.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
