import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Trends - Free Online Color Tool',
  description: 'Explore current color trends for your design projects. Free online color trends tool for designers. Stay updated with trending color palettes and popular color combinations.',
  alternates: { canonical: '/color-trends/' },
  keywords: ['color trends', 'trending colors', 'color trends tool', 'popular colors', 'color trends 2026'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-trends/',
    title: 'Color Trends - Free Online Color Tool | ColorKits',
    description: 'Explore current color trends for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Trends - Free Online Color Tool | ColorKits',
    description: 'Explore current color trends for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
