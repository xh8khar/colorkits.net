import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Food Color Palette - Free Online Color Tool',
  description: 'Generate stunning food palette color schemes instantly. Free online food palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/food-palette/' },
  keywords: ['food palette', 'food palette tool', 'food palette online', 'food palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/food-palette/',
    title: 'Food Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning food palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Food Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning food palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
