import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Wheel - Free Online Color Tool',
  description: 'Explore color relationships with an interactive color wheel. Free online color wheel for designers and artists. Visualize hue, saturation, and color harmony relationships with real-time updates.',
  alternates: { canonical: '/color-wheel/' },
  keywords: ['color wheel', 'color wheel tool', 'color harmony wheel', 'color relationships', 'color wheel online'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-wheel/',
    title: 'Color Wheel - Free Online Color Tool | ColorKits',
    description: 'Explore color relationships with an interactive color wheel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Wheel - Free Online Color Tool | ColorKits',
    description: 'Explore color relationships with an interactive color wheel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
