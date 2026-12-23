import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL to CMYK Converter - Free Online Color Tool',
  description: 'Convert HSL colors to CMYK print values instantly. Free browser-based HSL to CMYK converter with live preview, manual color picker and one-click copy.',
  alternates: { canonical: '/hsl-to-cmyk/' },
  keywords: ['hsl to cmyk', 'hsl to cmyk converter', 'convert hsl to cmyk', 'hsl cmyk', 'print color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-to-cmyk/',
    title: 'HSL to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to CMYK print values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL to CMYK Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to CMYK print values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
