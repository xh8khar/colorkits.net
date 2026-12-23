import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Brand Palette Generator - Free Online Color Tool',
  description: 'Generate brand palette for your design projects. Free online brand palette with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/brand-palette-generator/' },
  keywords: ['brand palette', 'brand palette generator', 'brand palette tool', 'brand palette online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/brand-palette-generator/',
    title: 'Brand Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate brand palette for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Brand Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate brand palette for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
