import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Logo Palette - Free Online Color Tool',
  description: 'Create memorable color palettes designed for logo and brand identity. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/logo-palette/' },
  keywords: ['logo palette', 'logo palette tool', 'logo palette online', 'logo palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/logo-palette/',
    title: 'Logo Palette - Free Online Color Tool | ColorKits',
    description: 'Create memorable color palettes designed for logo and brand identity.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Logo Palette - Free Online Color Tool | ColorKits',
    description: 'Create memorable color palettes designed for logo and brand identity.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
