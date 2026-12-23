import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Pastel Palette Generator - Free Online Color Tool',
  description: 'Generate stunning pastel palette generator color schemes instantly. Free online pastel palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/pastel-palette-generator/' },
  keywords: ['pastel palette generator', 'pastel palette generator tool', 'pastel palette generator online', 'pastel palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/pastel-palette-generator/',
    title: 'Pastel Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning pastel palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Pastel Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning pastel palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
