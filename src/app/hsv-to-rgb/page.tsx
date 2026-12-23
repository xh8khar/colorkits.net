import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSV to RGB Converter - Free Online Color Tool',
  description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly. Free online HSV to RGB converter for designers and developers working with color models.',
  alternates: { canonical: '/hsv-to-rgb/' },
  keywords: ['hsv to rgb', 'hsv to rgb converter', 'hsv to rgb color', 'hsv color to rgb', 'hsv converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsv-to-rgb/',
    title: 'HSV to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSV to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
