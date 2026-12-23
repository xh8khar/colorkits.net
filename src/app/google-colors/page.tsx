import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Google Brand Colors - Free Online Color Tool',
  description: 'Browse and explore google brand colors for your design projects. Free online reference tool for designers and developers. Find and copy exact brand color values with HEX, RGB, and HSL codes.',
  alternates: { canonical: '/google-colors/' },
  keywords: ['google colors', 'google colors tool', 'google colors online', 'google colors color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/google-colors/',
    title: 'Google Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore google brand colors for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Google Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore google brand colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
