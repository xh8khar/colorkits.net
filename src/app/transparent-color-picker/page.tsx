import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Transparent Color Picker - Free Online Color Tool',
  description: 'Pick transparent and semi-transparent colors visually. Free online transparent color picker for designers and developers working with opacity and alpha channels.',
  alternates: { canonical: '/transparent-color-picker/' },
  keywords: ['transparent color picker', 'transparent color picker tool', 'transparent color picker online', 'transparent color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/transparent-color-picker/',
    title: 'Transparent Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick transparent and semi-transparent colors visually.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Transparent Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick transparent and semi-transparent colors visually.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
