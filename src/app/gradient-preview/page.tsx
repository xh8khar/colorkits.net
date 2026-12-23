import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Preview Tool - Free Online Color Tool',
  description: 'Create beautiful gradient preview with customizable options. Free online gradient preview generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-preview/' },
  keywords: ['gradient preview', 'css gradient preview', 'gradient live preview', 'gradient visualizer', 'gradient tester'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-preview/',
    title: 'Gradient Preview Tool - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient preview with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Preview Tool - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient preview with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
