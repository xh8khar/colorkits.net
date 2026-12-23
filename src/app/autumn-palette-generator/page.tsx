import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Autumn Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning autumn palette generator color schemes instantly. Free online autumn palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/autumn-palette-generator/' },
  keywords: ['autumn palette generator', 'autumn palette generator tool', 'autumn palette generator online', 'autumn palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/autumn-palette-generator/',
    title: 'Autumn Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning autumn palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Autumn Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning autumn palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
