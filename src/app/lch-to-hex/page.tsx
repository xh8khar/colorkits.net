import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LCH to HEX Converter - Free Online Color Tool',
  description: 'Convert LCH (Lightness, Chroma, Hue) color values to HEX codes instantly. Free online LCH to HEX converter for CSS Color Level 4 color format support.',
  alternates: { canonical: '/lch-to-hex/' },
  keywords: ['lch to hex', 'lch to hex converter', 'lch color to hex', 'cie lch to hex', 'lch converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lch-to-hex/',
    title: 'LCH to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH (Lightness, Chroma, Hue) color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LCH to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH (Lightness, Chroma, Hue) color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
