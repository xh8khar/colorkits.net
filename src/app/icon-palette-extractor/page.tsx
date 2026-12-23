import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Icon Palette Extractor - Free Online Color Tool',
  description: 'Analyze and detect colors in images and designs. Free online icon palette extractor for color analysis and optimization. Get detailed insights about color properties and distributions.',
  alternates: { canonical: '/icon-palette-extractor/' },
  keywords: ['icon palette extractor', 'icon palette extractor tool', 'icon palette extractor online', 'color extractor', 'color analyzer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/icon-palette-extractor/',
    title: 'Icon Palette Extractor - Free Online Color Tool | ColorKits',
    description: 'Analyze and detect colors in images and designs.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Icon Palette Extractor - Free Online Color Tool | ColorKits',
    description: 'Analyze and detect colors in images and designs.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
