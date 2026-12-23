import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Swift Color Assets Generator - Free Online Color Tool',
  description: 'Generate swift color assets for your design projects. Free online swift color assets with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/swift-color-assets-generator/' },
  keywords: ['swift color assets', 'swift color assets generator', 'swift color assets tool', 'swift color assets online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/swift-color-assets-generator/',
    title: 'Swift Color Assets Generator - Free Online Color Tool | ColorKits',
    description: 'Generate swift color assets for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Swift Color Assets Generator - Free Online Color Tool | ColorKits',
    description: 'Generate swift color assets for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
