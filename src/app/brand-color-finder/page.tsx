import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Brand Color Finder - Free Online Color Tool',
  description: 'Find and identify brand colors from any website or logo. Free online brand color finder for designers and developers. Extract exact brand color values for competitor analysis and design reference.',
  alternates: { canonical: '/brand-color-finder/' },
  keywords: ['brand color finder', 'brand color finder tool', 'brand color finder online', 'color extractor', 'color analyzer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/brand-color-finder/',
    title: 'Brand Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find and identify brand colors from any website or logo.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Brand Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find and identify brand colors from any website or logo.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
