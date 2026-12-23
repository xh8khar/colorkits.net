import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Retro Palette Generator - Free Online Color Tool',
  description: 'Generate stunning retro palette generator color schemes instantly. Free online retro palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/retro-palette-generator/' },
  keywords: ['retro palette generator', 'retro palette generator tool', 'retro palette generator online', 'retro palette generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/retro-palette-generator/',
    title: 'Retro Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning retro palette generator color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Retro Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning retro palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
