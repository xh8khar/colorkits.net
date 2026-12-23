import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to LCH Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to LCH (Lightness, Chroma, Hue) values instantly. Free online HEX to LCH converter supporting CSS Color Level 4 color format.',
  alternates: { canonical: '/hex-to-lch/' },
  keywords: ['hex to lch', 'hex to lch converter', 'lch color converter', 'hex to lch color', 'cie lch converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-lch/',
    title: 'HEX to LCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to LCH (Lightness, Chroma, Hue) values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to LCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to LCH (Lightness, Chroma, Hue) values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
