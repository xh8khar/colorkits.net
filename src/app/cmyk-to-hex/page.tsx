import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK to HEX Converter - Free Online Color Tool',
  description: 'Convert CMYK color values to HEX codes for web development. Free online CMYK to HEX converter for print designers moving projects from print to digital.',
  alternates: { canonical: '/cmyk-to-hex/' },
  keywords: ['cmyk to hex', 'cmyk to hex converter', 'cmyk to hex code', 'cmyk for web', 'cmyk converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-to-hex/',
    title: 'CMYK to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK color values to HEX codes for web development.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK color values to HEX codes for web development.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
