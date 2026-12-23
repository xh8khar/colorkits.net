import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL Color Picker - Free Online Color Tool',
  description: 'Pick HSL colors with an interactive color picker. Free online HSL color picker for web developers and designers. Select colors visually and get hsl() values with real-time preview.',
  alternates: { canonical: '/hsl-color-picker/' },
  keywords: ['hsl color picker', 'hsl color picker tool', 'hsl color picker online', 'hsl color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-color-picker/',
    title: 'HSL Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HSL colors with an interactive color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HSL colors with an interactive color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
