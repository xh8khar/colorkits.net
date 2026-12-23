import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to HSLA Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to HSLA values with alpha channel. Free online HEX to HSLA converter for web developers and designers. Supports transparency in color conversion.',
  alternates: { canonical: '/hex-to-hsla/' },
  keywords: ['hex to hsla', 'hex to hsla converter', 'hsla converter', 'hex to hsla color', 'hex with alpha'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-hsla/',
    title: 'HEX to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSLA values with alpha channel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HSLA values with alpha channel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
