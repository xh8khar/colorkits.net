import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Nature Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning nature palette generator color schemes instantly. Free online nature palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/nature-palette-generator/' },
  keywords: ['nature palette generator', 'nature palette generator tool', 'nature palette generator online', 'nature palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/nature-palette-generator/',
    title: 'Nature Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning nature palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Nature Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning nature palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
