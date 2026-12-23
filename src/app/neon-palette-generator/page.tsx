import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Neon Palette Generator - Free Online Color Tool',
  description: 'Generate stunning neon palette generator color schemes instantly. Free online neon palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/neon-palette-generator/' },
  keywords: ['neon palette generator', 'neon palette generator tool', 'neon palette generator online', 'neon palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/neon-palette-generator/',
    title: 'Neon Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning neon palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Neon Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning neon palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
