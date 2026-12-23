import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Corporate Color Palette - Free Online Color Tool',
  description: 'Generate stunning corporate palette color schemes instantly. Free online corporate palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/corporate-palette/' },
  keywords: ['corporate palette', 'corporate palette tool', 'corporate palette online', 'corporate palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/corporate-palette/',
    title: 'Corporate Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning corporate palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Corporate Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning corporate palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
