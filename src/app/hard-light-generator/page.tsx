import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Hard Light Generator - Free Online Color Tool',
  description: 'Generate hard light for your design projects. Free online hard light with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/hard-light-generator/' },
  keywords: ['hard light', 'hard light generator', 'hard light tool', 'hard light online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hard-light-generator/',
    title: 'Hard Light Generator - Free Online Color Tool | ColorKits',
    description: 'Generate hard light for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Hard Light Generator - Free Online Color Tool | ColorKits',
    description: 'Generate hard light for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
