import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL to HEX Converter - Free Online Color Tool',
  description: 'Convert HSL color values to HEX codes instantly. Free online HSL to HEX converter for web developers and designers. Enter hue, saturation, and lightness to get your HEX color code.',
  alternates: { canonical: '/hsl-to-hex/' },
  keywords: ['hsl to hex', 'hsl to hex converter', 'hsl to hex code', 'hsl color to hex', 'hsl converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-to-hex/',
    title: 'HSL to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
