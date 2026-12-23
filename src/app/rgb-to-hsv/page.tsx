import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to HSV Converter - Free Online Color Tool',
  description: 'Convert RGB color values to HSV (Hue, Saturation, Value) format instantly. Free online RGB to HSV converter for designers working with color picking interfaces.',
  alternates: { canonical: '/rgb-to-hsv/' },
  keywords: ['rgb to hsv', 'rgb to hsv converter', 'rgb color to hsv', 'rgb to hsv calculator', 'hsv converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-hsv/',
    title: 'RGB to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HSV (Hue, Saturation, Value) format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to HSV Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HSV (Hue, Saturation, Value) format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
