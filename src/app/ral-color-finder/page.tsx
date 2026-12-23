import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RAL Color Finder - Free Online Color Tool',
  description: 'Find RAL classic and design colors with digital color equivalents. Free online RAL color finder for industrial and architectural designers. Look up RAL color codes with HEX, RGB, and CMYK conversions.',
  alternates: { canonical: '/ral-color-finder/' },
  keywords: ['ral finder', 'ral colors', 'ral color lookup', 'ral to hex', 'ral color finder'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/ral-color-finder/',
    title: 'RAL Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find RAL classic and design colors with digital color equivalents.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RAL Color Finder - Free Online Color Tool | ColorKits',
    description: 'Find RAL classic and design colors with digital color equivalents.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
