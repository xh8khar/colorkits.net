import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to HSL Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to HSL values instantly. Free online HEX to HSL converter for web developers and designers. Get hue, saturation, and lightness values from any HEX color.',
  alternates: { canonical: '/hex-to-hsl/' },
  keywords: ['hex to hsl', 'hex to hsl converter', 'hsl converter', 'hex to hsl color', 'hsl color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-hsl/',
    title: 'HEX to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSL values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSL values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
