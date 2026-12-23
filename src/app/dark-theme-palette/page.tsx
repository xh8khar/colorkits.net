import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dark Theme Color Palette - Free Online Color Tool',
  description: 'Generate stunning dark theme palette color schemes instantly. Free online dark theme palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/dark-theme-palette/' },
  keywords: ['dark theme palette', 'dark theme palette tool', 'dark theme palette online', 'dark theme palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/dark-theme-palette/',
    title: 'Dark Theme Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning dark theme palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Dark Theme Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning dark theme palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
