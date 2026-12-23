import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL to HWB Converter - Free Online Color Tool',
  description: 'Convert HSL colors to HWB for a more intuitive white and black mixing model. Free HSL to HWB converter with live preview and copy-ready output.',
  alternates: { canonical: '/hsl-to-hwb/' },
  keywords: ['hsl to hwb', 'hsl to hwb converter', 'convert hsl to hwb', 'hsl hwb', 'hwb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-to-hwb/',
    title: 'HSL to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to HWB values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to HWB values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
