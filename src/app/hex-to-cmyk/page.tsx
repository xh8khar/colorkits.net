import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to CMYK Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to CMYK values for print preparation. Free online HEX to CMYK converter for graphic designers and print professionals. Accurate color space conversion.',
  alternates: { canonical: '/hex-to-cmyk/' },
  keywords: ['hex to cmyk', 'hex to cmyk converter', 'cmyk converter', 'hex to cmyk print', 'cmyk color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-cmyk/',
    title: 'HEX to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to CMYK values for print preparation.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to CMYK values for print preparation.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
