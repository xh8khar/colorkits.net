import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gaming Palette - Free Online Color Tool',
  description: 'Generate energetic gaming color palettes for immersive experiences. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/gaming-palette/' },
  keywords: ['gaming palette', 'gaming palette tool', 'gaming palette online', 'gaming palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/gaming-palette/',
    title: 'Gaming Palette - Free Online Color Tool | ColorKits',
    description: 'Generate energetic gaming color palettes for immersive experiences.',
  },
  twitter: {
    title: 'Gaming Palette - Free Online Color Tool | ColorKits',
    description: 'Generate energetic gaming color palettes for immersive experiences.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
