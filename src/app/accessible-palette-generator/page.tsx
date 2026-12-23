import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Accessible Color Palette Generator - Free Online Color Tool',
  description: 'Generate stunning accessible palette generator color schemes instantly. Free online accessible palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/accessible-palette-generator/' },
  keywords: ['accessible palette generator', 'accessible palette generator tool', 'accessible palette generator online', 'accessible palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/accessible-palette-generator/',
    title: 'Accessible Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning accessible palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Accessible Color Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning accessible palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
