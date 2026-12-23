import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Artwork Palette Generator - Free Online Color Tool',
  description: 'Generate artwork palette for your design projects. Free online artwork palette with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/artwork-palette-generator/' },
  keywords: ['artwork palette', 'artwork palette generator', 'artwork palette tool', 'artwork palette online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/artwork-palette-generator/',
    title: 'Artwork Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate artwork palette for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Artwork Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate artwork palette for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
