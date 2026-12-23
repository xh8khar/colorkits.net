import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Split Complementary Palette Generator - Free Online Color Tool',
  description: 'Generate stunning split complementary palette color schemes instantly. Free online split complementary palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/split-complementary-palette/' },
  keywords: ['split complementary palette', 'split complementary palette tool', 'split complementary palette online', 'split complementary palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/split-complementary-palette/',
    title: 'Split Complementary Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning split complementary palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Split Complementary Palette Generator - Free Online Color Tool | ColorKits',
    description: 'Generate stunning split complementary palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
