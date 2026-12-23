import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Flutter Theme Generator - Free Online Color Tool',
  description: 'Generate flutter theme for your projects. Free online flutter theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/flutter-theme-generator/' },
  keywords: ['flutter theme', 'flutter theme generator', 'theme generator', 'color theme generator', 'flutter theme theme'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/flutter-theme-generator/',
    title: 'Flutter Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate flutter theme for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Flutter Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate flutter theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
