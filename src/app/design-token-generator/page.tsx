import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Design Token Generator - Free Online Color Tool',
  description: 'Generate design token for your design projects. Free online design token with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/design-token-generator/' },
  keywords: ['design token', 'design token generator', 'design token tool', 'design token online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/design-token-generator/',
    title: 'Design Token Generator - Free Online Color Tool | ColorKits',
    description: 'Generate design token for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Design Token Generator - Free Online Color Tool | ColorKits',
    description: 'Generate design token for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
