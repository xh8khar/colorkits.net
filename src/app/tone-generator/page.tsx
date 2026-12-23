import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tone Generator - Free Online Color Tool',
  description: 'Generate tone for your design projects. Free online tone with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/tone-generator/' },
  keywords: ['tone', 'tone generator', 'tone tool', 'tone online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tone-generator/',
    title: 'Tone Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tone for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tone Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tone for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
