import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Summer Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning summer palette generator color schemes instantly. Free online summer palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/summer-palette-generator/' },
  keywords: ['summer palette generator', 'summer palette generator tool', 'summer palette generator online', 'summer palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/summer-palette-generator/',
    title: 'Summer Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning summer palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Summer Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning summer palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
