import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gaming Palette - Free Online Color Tool',
  description: 'Generate energetic gaming color palettes for immersive experiences. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/gaming-palette/' },
  keywords: ['gaming palette', 'gaming palette tool', 'gaming palette online', 'gaming palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gaming-palette/',
    title: 'Gaming Palette - Free Online Color Tool | ColorKits',
    description: 'Generate energetic gaming color palettes for immersive experiences.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gaming Palette - Free Online Color Tool | ColorKits',
    description: 'Generate energetic gaming color palettes for immersive experiences.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
