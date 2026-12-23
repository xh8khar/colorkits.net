import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Pixel Color Picker - Free Online Color Tool',
  description: 'Pick individual pixel colors from images with precision zoom. Free online pixel color picker for detailed color analysis and extraction from digital images.',
  alternates: { canonical: '/pixel-color-picker/' },
  keywords: ['pixel color picker', 'pixel color picker tool', 'pixel color picker online', 'pixel color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/pixel-color-picker/',
    title: 'Pixel Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick individual pixel colors from images with precision zoom.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Pixel Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick individual pixel colors from images with precision zoom.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
