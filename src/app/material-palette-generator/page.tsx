import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Material Design Palette Generator - Free Online Color Tool',
  description: 'Generate stunning material palette generator color schemes instantly. Free online material palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/material-palette-generator/' },
  keywords: ['material palette generator', 'material palette generator tool', 'material palette generator online', 'material palette generator color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/material-palette-generator/',
    title: 'Material Design Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning material palette generator color schemes instantly.',
  },
  twitter: {
    title: 'Material Design Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning material palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
