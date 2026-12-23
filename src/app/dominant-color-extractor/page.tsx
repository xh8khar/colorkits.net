import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dominant Color Extractor - Free Online Color Tool',
  description: 'Extract dominant colors from any image with AI-powered analysis. Free online dominant color extractor for designers and developers. Get the most prominent color palette from your photos and graphics.',
  alternates: { canonical: '/dominant-color-extractor/' },
  keywords: ['dominant color extractor', 'dominant color extractor tool', 'dominant color extractor online', 'color extractor', 'color analyzer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/dominant-color-extractor/',
    title: 'Dominant Color Extractor - Free Online Color Tool | ColorKits',
    description: 'Extract dominant colors from any image with AI-powered analysis.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Dominant Color Extractor - Free Online Color Tool | ColorKits',
    description: 'Extract dominant colors from any image with AI-powered analysis.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
