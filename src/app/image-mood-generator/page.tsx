import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image Mood Generator - Free Online Color Tool',
  description: 'Generate image mood for your design projects. Free online image mood with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/image-mood-generator/' },
  keywords: ['image mood', 'image mood generator', 'image mood tool', 'image mood online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/image-mood-generator/',
    title: 'Image Mood Generator - Free Online Color Tool | ColorKits',
    description: 'Generate image mood for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Image Mood Generator - Free Online Color Tool | ColorKits',
    description: 'Generate image mood for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
