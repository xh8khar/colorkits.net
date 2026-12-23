import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LCH Color Picker - Free Online Color Tool',
  description: 'Pick LCH color values with an interactive color picker. Free online LCH color picker for CSS Color Level 4 and advanced color science applications.',
  alternates: { canonical: '/lch-color-picker/' },
  keywords: ['lch color picker', 'lch color picker tool', 'lch color picker online', 'lch color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lch-color-picker/',
    title: 'LCH Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick LCH color values with an interactive color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LCH Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick LCH color values with an interactive color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
