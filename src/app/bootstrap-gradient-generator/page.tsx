import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Bootstrap Gradient Generator - Free Online Color Tool',
  description: 'Generate bootstrap gradient for your design projects. Free online bootstrap gradient with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/bootstrap-gradient-generator/' },
  keywords: ['bootstrap gradient', 'bootstrap gradient generator', 'bootstrap gradient tool', 'bootstrap gradient online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/bootstrap-gradient-generator/',
    title: 'Bootstrap Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate bootstrap gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Bootstrap Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate bootstrap gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
