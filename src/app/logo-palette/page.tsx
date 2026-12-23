import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Logo Palette - Free Online Color Tool',
  description: 'Create memorable color palettes designed for logo and brand identity. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/logo-palette/' },
  keywords: ['logo palette', 'logo palette tool', 'logo palette online', 'logo palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/logo-palette/',
    title: 'Logo Palette - Free Online Color Tool | ColorKits',
    description: 'Create memorable color palettes designed for logo and brand identity.',
  },
  twitter: {
    title: 'Logo Palette - Free Online Color Tool | ColorKits',
    description: 'Create memorable color palettes designed for logo and brand identity.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
