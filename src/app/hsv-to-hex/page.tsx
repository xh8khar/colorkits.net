import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSV to HEX Converter - Free Online Color Tool',
  description: 'Convert HSV (Hue, Saturation, Value) color values to HEX codes instantly. Free online HSV to HEX converter for designers working with color picker interfaces.',
  alternates: { canonical: '/hsv-to-hex/' },
  keywords: ['hsv to hex', 'hsv to hex converter', 'hsv to hex code', 'hsv color to hex', 'hsv converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsv-to-hex/',
    title: 'HSV to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSV to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
