import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to CMYK Converter - Free Online Color Tool',
  description: 'Convert RGB color values to CMYK for print preparation. Free online RGB to CMYK converter for graphic designers and print professionals. Accurate screen-to-print color conversion.',
  alternates: { canonical: '/rgb-to-cmyk/' },
  keywords: ['rgb to cmyk', 'rgb to cmyk converter', 'cmyk for print', 'rgb to cmyk print', 'cmyk converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-cmyk/',
    title: 'RGB to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to CMYK for print preparation.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to CMYK for print preparation.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
