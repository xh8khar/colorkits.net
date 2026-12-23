import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Grayscale Generator - Free Online Color Tool',
  description: 'Generate grayscale for your design projects. Free online grayscale with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/grayscale-generator/' },
  keywords: ['grayscale', 'grayscale generator', 'grayscale tool', 'grayscale online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/grayscale-generator/',
    title: 'Grayscale Generator - Free Online Color Tool | ColorKits',
    description: 'Generate grayscale for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Grayscale Generator - Free Online Color Tool | ColorKits',
    description: 'Generate grayscale for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
