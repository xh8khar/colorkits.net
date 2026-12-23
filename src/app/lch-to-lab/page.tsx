import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LCH to LAB Converter - Free Online Color Tool',
  description: 'Convert LCH colors back to CIELAB coordinates for analysis and color matching. Free LCH to LAB converter with live preview and manual picker.',
  alternates: { canonical: '/lch-to-lab/' },
  keywords: ['lch to lab', 'lch to lab converter', 'convert lch to lab', 'cielab converter', 'color space'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lch-to-lab/',
    title: 'LCH to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH colors to CIELAB coordinates in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LCH to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH colors to CIELAB coordinates in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
