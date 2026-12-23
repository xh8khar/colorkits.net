import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Browser Color Picker - Free Online Color Tool',
  description: 'Pick colors from web pages in your browser. Free online browser color picker for web developers and designers to inspect and capture colors from any webpage.',
  alternates: { canonical: '/browser-color-picker/' },
  keywords: ['browser color picker', 'browser color picker tool', 'browser color picker online', 'browser color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/browser-color-picker/',
    title: 'Browser Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from web pages in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Browser Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from web pages in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
