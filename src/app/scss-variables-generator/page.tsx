import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'SCSS Variables Generator - Free Online Color Tool',
  description: 'Generate scss variables for your design projects. Free online scss variables with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/scss-variables-generator/' },
  keywords: ['scss variables', 'scss variables generator', 'scss variables tool', 'scss variables online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/scss-variables-generator/',
    title: 'SCSS Variables Generator - Free Online Color Tool | ColorKits',
    description: 'Generate scss variables for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'SCSS Variables Generator - Free Online Color Tool | ColorKits',
    description: 'Generate scss variables for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
