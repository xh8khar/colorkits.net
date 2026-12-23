import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Random Palette Generator - Free Online Color Tool',
  description: 'Generate random palette for your design projects. Free online random palette with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/random-palette-generator/' },
  keywords: ['random palette', 'random palette generator', 'random palette tool', 'random palette online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/random-palette-generator/',
    title: 'Random Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate random palette for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Random Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate random palette for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
