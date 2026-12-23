import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Fashion Color Palette - Free Online Color Tool',
  description: 'Generate stunning fashion palette color schemes instantly. Free online fashion palette for designers and developers. Create harmonious color combinations with real-time preview and export options.',
  alternates: { canonical: '/fashion-palette/' },
  keywords: ['fashion palette', 'fashion palette tool', 'fashion palette online', 'fashion palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/fashion-palette/',
    title: 'Fashion Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning fashion palette color schemes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Fashion Color Palette - Free Online Color Tool | ColorKits',
    description: 'Generate stunning fashion palette color schemes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
