import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Harmonizer - Free Online Color Tool',
  description: 'Automatically adjust colors to create harmonious combinations. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/color-harmonizer/' },
  keywords: ['color harmonizer', 'color harmonizer tool', 'color harmonizer online', 'color harmonizer color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-harmonizer/',
    title: 'Color Harmonizer - Free Online Color Tool | ColorKits',
    description: 'Automatically adjust colors to create harmonious combinations.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Harmonizer - Free Online Color Tool | ColorKits',
    description: 'Automatically adjust colors to create harmonious combinations.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
