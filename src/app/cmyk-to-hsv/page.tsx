import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK to HSV Converter - Free Online Color Tool',
  description: 'Convert CMYK print colors to HSV values for screen and design tools. Free CMYK to HSV converter with live preview and manual color picker.',
  alternates: { canonical: '/cmyk-to-hsv/' },
  keywords: ['cmyk to hsv', 'cmyk to hsv converter', 'convert cmyk to hsv', 'cmyk hsv', 'screen color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-to-hsv/',
    title: 'CMYK to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HSV values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK print colors to HSV values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
