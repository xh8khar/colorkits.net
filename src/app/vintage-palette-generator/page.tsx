import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Vintage Palette Generator - Free Online Color Tool',
  description: 'Generate stunning vintage palette generator color schemes instantly. Free online vintage palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/vintage-palette-generator/' },
  keywords: ['vintage palette generator', 'vintage palette generator tool', 'vintage palette generator online', 'vintage palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/vintage-palette-generator/',
    title: 'Vintage Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning vintage palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Vintage Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning vintage palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
