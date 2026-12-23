import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'JSON Palette Generator - Free Online Color Tool',
  description: 'Generate json palette for your design projects. Free online json palette with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/json-palette-generator/' },
  keywords: ['json palette', 'json palette generator', 'json palette tool', 'json palette online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/json-palette-generator/',
    title: 'JSON Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate json palette for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'JSON Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate json palette for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
