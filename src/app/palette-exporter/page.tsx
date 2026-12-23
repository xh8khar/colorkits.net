import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Palette Exporter - Free Online Color Tool',
  description: 'Export your color palettes in CSS, SCSS, JSON, and other formats. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/palette-exporter/' },
  keywords: ['palette exporter', 'palette exporter tool', 'palette exporter online', 'color exporter', 'design export tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/palette-exporter/',
    title: 'Palette Exporter - Free Online Color Tool | ColorKits',
    description: 'Export palette exporter in multiple formats for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Palette Exporter - Free Online Color Tool | ColorKits',
    description: 'Export palette exporter in multiple formats for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
