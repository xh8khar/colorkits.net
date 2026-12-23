import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Square Palette Generator - Free Online Color Tool',
  description: 'Generate stunning square palette color schemes instantly. Free online square palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/square-palette/' },
  keywords: ['square palette', 'square palette tool', 'square palette online', 'square palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/square-palette/',
    title: 'Square Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning square palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Square Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning square palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
