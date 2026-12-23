import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Batch Color Converter - Free Online Color Tool',
  description: 'Convert multiple colors at once between different color formats. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/batch-color-converter/' },
  keywords: ['batch color converter', 'batch color converter converter', 'batch color converter tool', 'batch color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/batch-color-converter/',
    title: 'Batch Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert batch color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Batch Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert batch color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
