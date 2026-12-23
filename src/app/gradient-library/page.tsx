import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Library - Free Online Color Tool',
  description: 'Create beautiful gradient library with customizable options. Free online gradient library generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-library/' },
  keywords: ['gradient library', 'css gradient examples', 'gradient collection', 'premade gradients', 'gradient inspiration'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-library/',
    title: 'Gradient Library - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient library with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Library - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient library with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
