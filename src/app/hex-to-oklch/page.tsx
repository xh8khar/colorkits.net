import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to OKLCH Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to OKLCH (Lightness, Chroma, Hue) values instantly. Free online HEX to OKLCH converter for modern CSS Color Level 4 color format support.',
  alternates: { canonical: '/hex-to-oklch/' },
  keywords: ['hex to oklch', 'hex to oklch converter', 'oklch converter', 'hex to oklch color', 'oklch color space'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-oklch/',
    title: 'HEX to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to OKLCH (Lightness, Chroma, Hue) values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to OKLCH (Lightness, Chroma, Hue) values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
