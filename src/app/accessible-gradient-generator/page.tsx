import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Accessible Gradient Generator - Free Online Color Tool',
  description: 'Generate accessible gradient for your design projects. Free online accessible gradient with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/accessible-gradient-generator/' },
  keywords: ['accessible gradient', 'accessible gradient generator', 'accessible gradient tool', 'accessible gradient online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/accessible-gradient-generator/',
    title: 'Accessible Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate accessible gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Accessible Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate accessible gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
