import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Monochromatic Palette Generator - Free Online Color Tool',
  description: 'Generate stunning monochromatic palette color schemes instantly. Free online monochromatic palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/monochromatic-palette/' },
  keywords: ['monochromatic palette', 'monochromatic palette tool', 'monochromatic palette online', 'monochromatic palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/monochromatic-palette/',
    title: 'Monochromatic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning monochromatic palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Monochromatic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning monochromatic palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
