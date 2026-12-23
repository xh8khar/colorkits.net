import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Batch Color Converter - Free Online Color Tool',
  description: 'Convert multiple colors at once between different color formats. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/batch-color-converter/' },
  keywords: ['batch color converter', 'batch color converter converter', 'batch color converter tool', 'batch color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/batch-color-converter/',
    title: 'Batch Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert batch color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Batch Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert batch color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
