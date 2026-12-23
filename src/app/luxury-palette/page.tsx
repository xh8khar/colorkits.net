import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Luxury Color Palette - Free Online Color Tool',
  description: 'Generate stunning luxury palette color schemes instantly. Free online luxury palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/luxury-palette/' },
  keywords: ['luxury palette', 'luxury palette tool', 'luxury palette online', 'luxury palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/luxury-palette/',
    title: 'Luxury Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning luxury palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Luxury Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning luxury palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
