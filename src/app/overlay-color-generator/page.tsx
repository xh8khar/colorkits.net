import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Overlay Color Generator - Free Online Color Tool',
  description: 'Generate overlay color for your design projects. Free online overlay color with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/overlay-color-generator/' },
  keywords: ['overlay color', 'overlay color generator', 'overlay color tool', 'overlay color online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/overlay-color-generator/',
    title: 'Overlay Color Generator - Free Online Color Tool | ColorKits',
    description: 'Generate overlay color for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Overlay Color Generator - Free Online Color Tool | ColorKits',
    description: 'Generate overlay color for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
