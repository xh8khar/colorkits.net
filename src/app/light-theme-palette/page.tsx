import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Light Theme Color Palette - Free Online Color Tool',
  description: 'Generate stunning light theme palette color schemes instantly. Free online light theme palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/light-theme-palette/' },
  keywords: ['light theme palette', 'light theme palette tool', 'light theme palette online', 'light theme palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/light-theme-palette/',
    title: 'Light Theme Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning light theme palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Light Theme Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning light theme palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
