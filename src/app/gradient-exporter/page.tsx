import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Exporter - Free Online Color Tool',
  description: 'Create beautiful gradient exporter with customizable options. Free online gradient exporter generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-exporter/' },
  keywords: ['gradient exporter', 'export gradient', 'gradient to css', 'gradient to svg', 'gradient download'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-exporter/',
    title: 'Gradient Exporter - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient exporter with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Exporter - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient exporter with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
