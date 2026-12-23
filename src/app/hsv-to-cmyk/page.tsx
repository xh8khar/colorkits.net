import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSV to CMYK Converter - Free Online Color Tool',
  description: 'Convert HSV color values to CMYK for print production. Free online HSV to CMYK converter with manual color picker and instant copy-ready output.',
  alternates: { canonical: '/hsv-to-cmyk/' },
  keywords: ['hsv to cmyk', 'hsv to cmyk converter', 'convert hsv to cmyk', 'hsv cmyk', 'print color conversion'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsv-to-cmyk/',
    title: 'HSV to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV colors to CMYK print values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSV to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV colors to CMYK print values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
