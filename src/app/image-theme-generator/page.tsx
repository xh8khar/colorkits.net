import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image Theme Generator - Free Online Color Tool',
  description: 'Generate image theme for your projects. Free online image theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/image-theme-generator/' },
  keywords: ['image theme', 'image theme generator', 'theme generator', 'color theme generator', 'image theme theme'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/image-theme-generator/',
    title: 'Image Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate image theme for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Image Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate image theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
