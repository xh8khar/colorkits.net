import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB Color Picker - Free Online Color Tool',
  description: 'Pick RGB colors with an interactive color picker. Free online RGB color picker for web developers and designers. Select colors visually and get rgb() values instantly with live preview.',
  alternates: { canonical: '/rgb-color-picker/' },
  keywords: ['rgb color picker', 'rgb color picker tool', 'rgb color picker online', 'rgb color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-color-picker/',
    title: 'RGB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick RGB colors with an interactive color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick RGB colors with an interactive color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
