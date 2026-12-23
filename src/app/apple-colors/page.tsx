import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Apple Brand Colors - Free Online Color Tool',
  description: 'Browse and explore apple brand colors for your design projects. Free online reference tool for designers and developers. Find and copy exact brand color values with HEX, RGB, and HSL codes.',
  alternates: { canonical: '/apple-colors/' },
  keywords: ['apple colors', 'apple colors tool', 'apple colors online', 'apple colors color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/apple-colors/',
    title: 'Apple Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore apple brand colors for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Apple Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore apple brand colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
