import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Dodge Generator - Free Online Color Tool',
  description: 'Generate color dodge for your design projects. Free online color dodge with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/color-dodge-generator/' },
  keywords: ['color dodge', 'color dodge generator', 'color dodge tool', 'color dodge online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-dodge-generator/',
    title: 'Color Dodge Generator - Free Online Color Tool | ColorKits',
    description: 'Generate color dodge for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Dodge Generator - Free Online Color Tool | ColorKits',
    description: 'Generate color dodge for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
