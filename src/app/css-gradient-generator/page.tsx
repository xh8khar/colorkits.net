import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CSS Gradient Generator - Free Online Color Tool',
  description: 'Create beautiful css gradient with customizable colors and angles. Free online css gradient generator for web developers and designers. Generate smooth color transitions with real-time preview and ready-to-use CSS code.',
  alternates: { canonical: '/css-gradient-generator/' },
  keywords: ['css gradient', 'css gradient generator', 'css css gradient', 'css gradient online', 'gradient generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/css-gradient-generator/',
    title: 'CSS Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful css gradient with customizable colors and angles.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CSS Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful css gradient with customizable colors and angles.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
