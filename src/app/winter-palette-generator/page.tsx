import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Winter Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning winter palette generator color schemes instantly. Free online winter palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/winter-palette-generator/' },
  keywords: ['winter palette generator', 'winter palette generator tool', 'winter palette generator online', 'winter palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/winter-palette-generator/',
    title: 'Winter Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning winter palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Winter Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning winter palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
