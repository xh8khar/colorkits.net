import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Analogous Palette Generator - Free Online Color Tool',
  description: 'Generate stunning analogous palette color schemes instantly. Free online analogous palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/analogous-palette/' },
  keywords: ['analogous palette', 'analogous palette tool', 'analogous palette online', 'analogous palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/analogous-palette/',
    title: 'Analogous Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning analogous palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Analogous Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning analogous palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
