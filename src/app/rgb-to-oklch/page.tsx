import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to OKLCH Converter - Free Online Color Tool',
  description: 'Convert RGB color values to OKLCH (Lightness, Chroma, Hue) format instantly. Free online RGB to OKLCH converter for modern CSS Color Level 4 color format support.',
  alternates: { canonical: '/rgb-to-oklch/' },
  keywords: ['rgb to oklch', 'rgb to oklch converter', 'rgb to oklch color', 'oklch color space', 'rgb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-oklch/',
    title: 'RGB to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to OKLCH (Lightness, Chroma, Hue) format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to OKLCH (Lightness, Chroma, Hue) format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
