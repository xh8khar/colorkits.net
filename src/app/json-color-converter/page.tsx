import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'JSON Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from structured JSON color format. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/json-color-converter/' },
  keywords: ['json color converter', 'json color converter converter', 'json color converter tool', 'json color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/json-color-converter/',
    title: 'JSON Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert json color converter between different color formats and systems.',
  },
  twitter: {
    title: 'JSON Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert json color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
