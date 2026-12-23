import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Pantone Finder - Free Online Color Tool',
  description: 'Find Pantone colors and match them to digital color values. Free online Pantone color finder for graphic designers. Look up Pantone formulas with HEX, RGB, and CMYK equivalents.',
  alternates: { canonical: '/pantone-finder/' },
  keywords: ['pantone finder', 'pantone colors', 'pantone color lookup', 'pantone to hex', 'pantone color finder'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/pantone-finder/',
    title: 'Pantone Finder - Free Online Color Tool | ColorKits',
    description: 'Find Pantone colors and match them to digital color values.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Pantone Finder - Free Online Color Tool | ColorKits',
    description: 'Find Pantone colors and match them to digital color values.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
