import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dynamic Theme Generator - Free Online Color Tool',
  description: 'Generate dynamic theme for your projects. Free online dynamic theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/dynamic-theme-generator/' },
  keywords: ['dynamic theme', 'dynamic theme generator', 'theme generator', 'color theme generator', 'dynamic theme theme'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/dynamic-theme-generator/',
    title: 'Dynamic Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate dynamic theme for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Dynamic Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate dynamic theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
