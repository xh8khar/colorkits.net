import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LCH to RGB Converter - Free Online Color Tool',
  description: 'Convert LCH (Lightness, Chroma, Hue) color values to RGB format instantly. Free online LCH to RGB converter for modern color space workflows and CSS Color Level 4.',
  alternates: { canonical: '/lch-to-rgb/' },
  keywords: ['lch to rgb', 'lch to rgb converter', 'lch color to rgb', 'cie lch to rgb', 'lch converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lch-to-rgb/',
    title: 'LCH to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH (Lightness, Chroma, Hue) color values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LCH to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert LCH (Lightness, Chroma, Hue) color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
