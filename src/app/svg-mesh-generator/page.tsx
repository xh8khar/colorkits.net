import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'SVG Mesh Generator - Free Online Color Tool',
  description: 'Generate svg mesh for your design projects. Free online svg mesh with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/svg-mesh-generator/' },
  keywords: ['svg mesh', 'svg mesh generator', 'svg mesh tool', 'svg mesh online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/svg-mesh-generator/',
    title: 'SVG Mesh Generator - Free Online Color Tool | ColorKits',
    description: 'Generate svg mesh for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'SVG Mesh Generator - Free Online Color Tool | ColorKits',
    description: 'Generate svg mesh for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
