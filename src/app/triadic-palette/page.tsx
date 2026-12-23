import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Triadic Palette Generator - Free Online Color Tool',
  description: 'Generate stunning triadic palette color schemes instantly. Free online triadic palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/triadic-palette/' },
  keywords: ['triadic palette', 'triadic palette tool', 'triadic palette online', 'triadic palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/triadic-palette/',
    title: 'Triadic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning triadic palette color schemes instantly.',
  },
  twitter: {
    title: 'Triadic Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning triadic palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
