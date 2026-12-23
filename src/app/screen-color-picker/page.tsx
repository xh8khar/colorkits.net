import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Screen Color Picker - Free Online Color Tool',
  description: 'Pick colors from anywhere on your screen. Free online screen color picker for designers and developers. Identify and capture color values from any application or website.',
  alternates: { canonical: '/screen-color-picker/' },
  keywords: ['screen color picker', 'screen color picker tool', 'screen color picker online', 'screen color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/screen-color-picker/',
    title: 'Screen Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from anywhere on your screen.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Screen Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from anywhere on your screen.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
