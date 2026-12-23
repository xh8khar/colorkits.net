import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to HSV Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to HSV (Hue, Saturation, Value) values instantly. Free online HEX to HSV converter for designers and developers working with color picking interfaces.',
  alternates: { canonical: '/hex-to-hsv/' },
  keywords: ['hex to hsv', 'hex to hsv converter', 'hsv converter', 'hex to hsv color', 'hsv color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-hsv/',
    title: 'HEX to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSV (Hue, Saturation, Value) values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSV (Hue, Saturation, Value) values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
