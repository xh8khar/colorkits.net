import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Spring Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning spring palette generator color schemes instantly. Free online spring palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/spring-palette-generator/' },
  keywords: ['spring palette generator', 'spring palette generator tool', 'spring palette generator online', 'spring palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/spring-palette-generator/',
    title: 'Spring Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning spring palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Spring Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning spring palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
