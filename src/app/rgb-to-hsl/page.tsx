import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to HSL Converter - Free Online Color Tool',
  description: 'Convert RGB color values to HSL (Hue, Saturation, Lightness) format instantly. Free online RGB to HSL converter for web developers and designers. Supports rgb() and rgba() input formats.',
  alternates: { canonical: '/rgb-to-hsl/' },
  keywords: ['rgb to hsl', 'rgb to hsl converter', 'rgb color to hsl', 'rgb to hsl calculator', 'hsl converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-hsl/',
    title: 'RGB to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HSL (Hue, Saturation, Lightness) format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HSL (Hue, Saturation, Lightness) format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
