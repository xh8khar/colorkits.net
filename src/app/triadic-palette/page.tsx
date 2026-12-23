import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Triadic Palette Generator - Free Online Color Tool',
  description: 'Generate stunning triadic palette color schemes instantly. Free online triadic palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/triadic-palette/' },
  keywords: ['triadic palette', 'triadic palette tool', 'triadic palette online', 'triadic palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/triadic-palette/',
    title: 'Triadic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning triadic palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Triadic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning triadic palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
