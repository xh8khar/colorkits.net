import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CSS Color Names Search - Free Online Color Tool',
  description: 'Search CSS named colors and HTML color names by HEX or RGB value. Free online CSS color names lookup with instant results for designers and developers.',
  alternates: { canonical: '/css-color-names-search/' },
  keywords: ['color name finder', 'color names', 'find color name', 'color name lookup', 'html color names'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/css-color-names-search/',
    title: 'CSS Color Names Search - Free Online Color Tool | ColorKits',
    description: 'Find the name of any color by its HEX or RGB value.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CSS Color Names Search - Free Online Color Tool | ColorKits',
    description: 'Find the name of any color by its HEX or RGB value.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
