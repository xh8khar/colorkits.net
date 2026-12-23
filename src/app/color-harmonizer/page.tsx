import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Harmonizer - Free Online Color Tool',
  description: 'Automatically adjust colors to create harmonious combinations. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/color-harmonizer/' },
  keywords: ['color harmonizer', 'color harmonizer tool', 'color harmonizer online', 'color harmonizer color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/color-harmonizer/',
    title: 'Color Harmonizer - Free Online Color Tool | ColorKits',
    description: 'Automatically adjust colors to create harmonious combinations.',
  },
  twitter: {
    title: 'Color Harmonizer - Free Online Color Tool | ColorKits',
    description: 'Automatically adjust colors to create harmonious combinations.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
