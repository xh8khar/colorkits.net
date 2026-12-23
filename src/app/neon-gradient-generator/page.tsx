import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Neon Gradient Generator - Free Online Color Tool',
  description: 'Generate and explore neon gradient generator for your design projects. Free online tool for designers and developers. Create beautiful color combinations with real-time preview.',
  alternates: { canonical: '/neon-gradient-generator/' },
  keywords: ['neon gradient generator', 'neon gradient generator tool', 'neon gradient generator online', 'neon gradient generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/neon-gradient-generator/',
    title: 'Neon Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore neon gradient generator for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Neon Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore neon gradient generator for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
