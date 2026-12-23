import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CSS Variable Generator - Free Online Color Tool',
  description: 'Generate css variable for your design projects. Free online css variable with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/css-variable-generator/' },
  keywords: ['css variable', 'css variable generator', 'css variable tool', 'css variable online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/css-variable-generator/',
    title: 'CSS Variable Generator - Free Online Color Tool | ColorKits',
    description: 'Generate css variable for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CSS Variable Generator - Free Online Color Tool | ColorKits',
    description: 'Generate css variable for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
