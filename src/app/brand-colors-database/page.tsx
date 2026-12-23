import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Brand Colors Database - Free Online Color Tool',
  description: 'Browse and explore brand colors database for your design projects. Free online brand colors database reference tool for designers and developers. Find colors with search, filter, and copy-ready color values.',
  alternates: { canonical: '/brand-colors-database/' },
  keywords: ['brand colors database', 'brand colors database reference', 'brand colors database library', 'brand colors database online', 'color reference'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/brand-colors-database/',
    title: 'Brand Colors Database - Free Online Color Tool | ColorKits',
    description: 'Browse and explore brand colors database for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Brand Colors Database - Free Online Color Tool | ColorKits',
    description: 'Browse and explore brand colors database for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
