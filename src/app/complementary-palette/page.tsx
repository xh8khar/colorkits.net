import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Complementary Palette Generator - Free Online Color Tool',
  description: 'Generate stunning complementary palette color schemes instantly. Free online complementary palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/complementary-palette/' },
  keywords: ['complementary palette', 'complementary palette tool', 'complementary palette online', 'complementary palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/complementary-palette/',
    title: 'Complementary Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning complementary palette color schemes instantly.',
  },
  twitter: {
    title: 'Complementary Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning complementary palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
