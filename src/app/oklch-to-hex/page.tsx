import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLCH to HEX Converter - Free Online Color Tool',
  description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to HEX codes instantly. Free online OKLCH to HEX converter for modern CSS Color Level 4 color format support.',
  alternates: { canonical: '/oklch-to-hex/' },
  keywords: ['oklch to hex', 'oklch to hex converter', 'oklch color to hex', 'oklch to hex code', 'oklch converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklch-to-hex/',
    title: 'OKLCH to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLCH to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
