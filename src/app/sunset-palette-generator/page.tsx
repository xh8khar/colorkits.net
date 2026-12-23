import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Sunset Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning sunset palette generator color schemes instantly. Free online sunset palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/sunset-palette-generator/' },
  keywords: ['sunset palette generator', 'sunset palette generator tool', 'sunset palette generator online', 'sunset palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/sunset-palette-generator/',
    title: 'Sunset Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning sunset palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Sunset Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning sunset palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
