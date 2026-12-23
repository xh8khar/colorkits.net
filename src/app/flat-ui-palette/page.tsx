import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Flat UI Color Palette - Free Online Color Tool',
  description: 'Generate stunning flat ui palette color schemes instantly. Free online flat ui palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/flat-ui-palette/' },
  keywords: ['flat ui palette', 'flat ui palette tool', 'flat ui palette online', 'flat ui palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/flat-ui-palette/',
    title: 'Flat UI Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning flat ui palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Flat UI Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning flat ui palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
