import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Photo Palette Generator - Free Online Color Tool',
  description: 'Generate photo palette for your design projects. Free online photo palette with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/photo-palette-generator/' },
  keywords: ['photo palette', 'photo palette generator', 'photo palette tool', 'photo palette online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/photo-palette-generator/',
    title: 'Photo Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate photo palette for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Photo Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate photo palette for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
