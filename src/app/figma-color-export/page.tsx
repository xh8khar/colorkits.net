import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Figma Color Export - Free Online Color Tool',
  description: 'Export your color palettes in Figma-compatible format. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/figma-color-export/' },
  keywords: ['figma color export', 'figma color export tool', 'figma color export online', 'color exporter', 'design export tool'],
  openGraph: {
    url: 'https://www.colorkits.net/figma-color-export/',
    title: 'Figma Color Export - Free Online Color Tool | ColorKits',
    description: 'Export figma color export in multiple formats for your projects.',
  },
  twitter: {
    title: 'Figma Color Export - Free Online Color Tool | ColorKits',
    description: 'Export figma color export in multiple formats for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
