import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Bootstrap Palette Generator - Free Online Color Tool',
  description: 'Generate stunning bootstrap palette generator color schemes instantly. Free online bootstrap palette generator for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/bootstrap-palette-generator/' },
  keywords: ['bootstrap palette generator', 'bootstrap palette generator tool', 'bootstrap palette generator online', 'bootstrap palette generator color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/bootstrap-palette-generator/',
    title: 'Bootstrap Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning bootstrap palette generator color schemes instantly.',
  },
  twitter: {
    title: 'Bootstrap Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning bootstrap palette generator color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
