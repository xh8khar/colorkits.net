import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Vintage Palette Generator - Free Online Color Tool',
  description: 'Generate stunning vintage palette generator color schemes instantly. Free online vintage palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/vintage-palette-generator/' },
  keywords: ['vintage palette generator', 'vintage palette generator tool', 'vintage palette generator online', 'vintage palette generator color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/vintage-palette-generator/',
    title: 'Vintage Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning vintage palette generator color schemes instantly.',
  },
  twitter: {
    title: 'Vintage Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning vintage palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
