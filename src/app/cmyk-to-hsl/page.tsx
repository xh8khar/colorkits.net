import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK to HSL Converter - Free Online Color Tool',
  description: 'Convert CMYK values to HSL for easier color adjustment on screen. Free CMYK to HSL converter with instant output and manual color picker.',
  alternates: { canonical: '/cmyk-to-hsl/' },
  keywords: ['cmyk to hsl', 'cmyk to hsl converter', 'convert cmyk to hsl', 'cmyk hsl', 'hsl converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-to-hsl/',
    title: 'CMYK to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HSL values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HSL values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
