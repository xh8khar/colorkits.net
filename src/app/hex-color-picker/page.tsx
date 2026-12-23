import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX Color Picker - Free Online Color Tool',
  description: 'Pick HEX color codes with an interactive color picker. Free online HEX color picker for web developers and designers. Select colors visually and get instant HEX values with real-time preview.',
  alternates: { canonical: '/hex-color-picker/' },
  keywords: ['hex color picker', 'hex color picker tool', 'hex color picker online', 'hex color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-color-picker/',
    title: 'HEX Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HEX color codes with an interactive color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HEX color codes with an interactive color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
