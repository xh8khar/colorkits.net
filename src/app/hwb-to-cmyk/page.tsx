import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HWB to CMYK Converter - Free Online Color Tool',
  description: 'Convert HWB colors to CMYK print values in one step. Free online HWB to CMYK converter with live preview and copy-ready results.',
  alternates: { canonical: '/hwb-to-cmyk/' },
  keywords: ['hwb to cmyk', 'hwb to cmyk converter', 'convert hwb to cmyk', 'hwb cmyk', 'print color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hwb-to-cmyk/',
    title: 'HWB to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB colors to CMYK print values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HWB to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB colors to CMYK print values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
