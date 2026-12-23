import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tint Generator - Free Online Color Tool',
  description: 'Generate tint for your design projects. Free online tint with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/tint-generator/' },
  keywords: ['tint', 'tint generator', 'tint tool', 'tint online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tint-generator/',
    title: 'Tint Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tint for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tint Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tint for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
