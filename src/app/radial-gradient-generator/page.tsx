import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Radial Gradient Generator - Free Online Color Tool',
  description: 'Create beautiful radial gradient with customizable colors and angles. Free online radial gradient generator for web developers and designers. Generate smooth color transitions with real-time preview and ready-to-use CSS code.',
  alternates: { canonical: '/radial-gradient-generator/' },
  keywords: ['radial gradient', 'radial gradient generator', 'css radial gradient', 'radial gradient css', 'gradient generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/radial-gradient-generator/',
    title: 'Radial Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful radial gradient with customizable colors and angles.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Radial Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful radial gradient with customizable colors and angles.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
