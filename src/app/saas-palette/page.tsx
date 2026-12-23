import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'SAAS Palette - Free Online Color Tool',
  description: 'Generate SaaS product color palettes for modern web applications. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/saas-palette/' },
  keywords: ['saas palette', 'saas palette tool', 'saas palette online', 'saas palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/saas-palette/',
    title: 'SAAS Palette - Free Online Color Tool | ColorKits',
    description: 'Generate SaaS product color palettes for modern web applications.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'SAAS Palette - Free Online Color Tool | ColorKits',
    description: 'Generate SaaS product color palettes for modern web applications.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
