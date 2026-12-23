import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'React Theme Generator - Free Online Color Tool',
  description: 'Generate react theme for your projects. Free online react theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/react-theme-generator/' },
  keywords: ['react theme', 'react theme generator', 'theme generator', 'color theme generator', 'react theme theme'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/react-theme-generator/',
    title: 'React Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate react theme for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'React Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate react theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
