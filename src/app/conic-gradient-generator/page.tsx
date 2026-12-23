import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Conic Gradient Generator - Free Online Color Tool',
  description: 'Create beautiful conic gradient with customizable colors and angles. Free online conic gradient generator for web developers and designers. Generate smooth color transitions with real-time preview and ready-to-use CSS code.',
  alternates: { canonical: '/conic-gradient-generator/' },
  keywords: ['conic gradient', 'conic gradient generator', 'css conic gradient', 'conic gradient css', 'gradient generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/conic-gradient-generator/',
    title: 'Conic Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful conic gradient with customizable colors and angles.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Conic Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful conic gradient with customizable colors and angles.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
