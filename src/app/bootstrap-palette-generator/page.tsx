import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Bootstrap Palette Generator - Free Online Color Tool',
  description: 'Generate stunning bootstrap palette generator color schemes instantly. Free online bootstrap palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/bootstrap-palette-generator/' },
  keywords: ['bootstrap palette generator', 'bootstrap palette generator tool', 'bootstrap palette generator online', 'bootstrap palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/bootstrap-palette-generator/',
    title: 'Bootstrap Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning bootstrap palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Bootstrap Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning bootstrap palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
