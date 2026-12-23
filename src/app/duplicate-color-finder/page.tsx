import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Duplicate Color Finder - Free Online Color Tool',
  description: 'Find duplicate or similar colors in your design projects. Free online duplicate color finder for designers and developers. Identify and eliminate redundant colors from your palette.',
  alternates: { canonical: '/duplicate-color-finder/' },
  keywords: ['duplicate color finder', 'duplicate color finder tool', 'duplicate color finder online', 'color extractor', 'color analyzer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/duplicate-color-finder/',
    title: 'Duplicate Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find duplicate or similar colors in your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Duplicate Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find duplicate or similar colors in your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
