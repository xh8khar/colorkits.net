import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to HEX Converter - Free Online Color Tool',
  description: 'Convert RGB color values to HEX codes instantly. Free online RGB to HEX converter for web developers and designers. Supports rgb(), rgba(), and comma-separated formats with real-time preview.',
  alternates: { canonical: '/rgb-to-hex/' },
  keywords: ['rgb to hex', 'rgb to hex converter', 'rgb color to hex', 'rgb to hex code', 'rgb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-hex/',
    title: 'RGB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
