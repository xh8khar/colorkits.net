import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Logo Color Extractor - Free Online Color Tool',
  description: 'Extract colors from logos and visual assets. Free online logo color extractor for designers. Generate color palettes from your logo with accurate color analysis.',
  alternates: { canonical: '/logo-color-extractor/' },
  keywords: ['logo color extractor', 'logo color extractor tool', 'logo color extractor online', 'color extractor', 'color analyzer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/logo-color-extractor/',
    title: 'Logo Color Extractor - Free Online Color Tool | ColorKits',
    description: 'Extract colors from logos and visual assets.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Logo Color Extractor - Free Online Color Tool | ColorKits',
    description: 'Extract colors from logos and visual assets.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
