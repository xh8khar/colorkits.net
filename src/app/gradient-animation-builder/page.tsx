import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Animation Builder - Free Online Color Tool',
  description: 'Create beautiful gradient animation builder with customizable options. Free online gradient animation builder generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-animation-builder/' },
  keywords: ['gradient animation', 'gradient animation builder', 'animated gradient css', 'css gradient animation', 'moving gradient background'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-animation-builder/',
    title: 'Gradient Animation Builder - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient animation builder with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Animation Builder - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient animation builder with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
