import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'JSON Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from structured JSON color format. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/json-color-converter/' },
  keywords: ['json color converter', 'json color converter converter', 'json color converter tool', 'json color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/json-color-converter/',
    title: 'JSON Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert json color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'JSON Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert json color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
