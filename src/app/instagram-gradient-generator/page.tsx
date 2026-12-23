import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Instagram Gradient Generator - Free Online Color Tool',
  description: 'Generate instagram gradient for your design projects. Free online instagram gradient with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/instagram-gradient-generator/' },
  keywords: ['instagram gradient', 'instagram gradient generator', 'instagram gradient tool', 'instagram gradient online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/instagram-gradient-generator/',
    title: 'Instagram Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate instagram gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Instagram Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate instagram gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
