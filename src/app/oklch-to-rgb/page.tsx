import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLCH to RGB Converter - Free Online Color Tool',
  description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to RGB format instantly. Free online OKLCH to RGB converter for modern CSS Color Level 4 and perceptually uniform color.',
  alternates: { canonical: '/oklch-to-rgb/' },
  keywords: ['oklch to rgb', 'oklch to rgb converter', 'oklch color to rgb', 'oklch to rgb value', 'oklch converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklch-to-rgb/',
    title: 'OKLCH to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLCH to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH (Lightness, Chroma, Hue) color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
