import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK to HWB Converter - Free Online Color Tool',
  description: 'Convert CMYK print colors to HWB for intuitive white and black mixing. Free CMYK to HWB converter with live preview and manual picker.',
  alternates: { canonical: '/cmyk-to-hwb/' },
  keywords: ['cmyk to hwb', 'cmyk to hwb converter', 'convert cmyk to hwb', 'cmyk hwb', 'hwb color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-to-hwb/',
    title: 'CMYK to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HWB values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HWB values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
