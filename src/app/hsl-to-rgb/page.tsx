import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL to RGB Converter - Free Online Color Tool',
  description: 'Convert HSL color values to RGB format instantly. Free online HSL to RGB converter for web developers and designers. Transform hue, saturation, and lightness into rgb() values.',
  alternates: { canonical: '/hsl-to-rgb/' },
  keywords: ['hsl to rgb', 'hsl to rgb converter', 'hsl to rgb color', 'hsl to rgb calculator', 'hsl converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-to-rgb/',
    title: 'HSL to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL color values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
