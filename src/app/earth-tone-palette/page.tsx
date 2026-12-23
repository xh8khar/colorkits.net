import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Earth Tone Color Palette - Free Online Color Tool',
  description: 'Generate stunning earth tone palette color schemes instantly. Free online earth tone palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/earth-tone-palette/' },
  keywords: ['earth tone palette', 'earth tone palette tool', 'earth tone palette online', 'earth tone palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/earth-tone-palette/',
    title: 'Earth Tone Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning earth tone palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Earth Tone Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning earth tone palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
