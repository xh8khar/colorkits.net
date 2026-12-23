import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image Gradient Generator - Free Online Color Tool',
  description: 'Create beautiful image gradient with customizable colors and angles. Free online image gradient generator for web developers and designers. Generate smooth color transitions with real-time preview and ready-to-use CSS code.',
  alternates: { canonical: '/image-gradient-generator/' },
  keywords: ['image gradient', 'image gradient generator', 'gradient over image', 'image overlay gradient', 'photo gradient'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/image-gradient-generator/',
    title: 'Image Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful image gradient with customizable colors and angles.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Image Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful image gradient with customizable colors and angles.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
