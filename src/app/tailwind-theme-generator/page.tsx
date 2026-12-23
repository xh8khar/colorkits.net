import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tailwind Theme Generator - Free Online Color Tool',
  description: 'Generate tailwind theme for your projects. Free online tailwind theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/tailwind-theme-generator/' },
  keywords: ['tailwind theme', 'tailwind theme generator', 'theme generator', 'color theme generator', 'tailwind theme theme'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tailwind-theme-generator/',
    title: 'Tailwind Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind theme for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tailwind Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
