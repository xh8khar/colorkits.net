import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Palette Importer - Free Online Color Tool',
  description: 'Import palette importer from external sources into your projects. Free online palette importer for designers and developers. Load color palettes and configurations from files and URLs.',
  alternates: { canonical: '/palette-importer/' },
  keywords: ['palette importer', 'palette importer tool', 'palette importer online', 'color importer', 'palette importer'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/palette-importer/',
    title: 'Palette Importer - Free Online Color Tool | ColorKits',
    description: 'Import palette importer from external sources into your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Palette Importer - Free Online Color Tool | ColorKits',
    description: 'Import palette importer from external sources into your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
