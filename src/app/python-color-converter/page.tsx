import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Python Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Python color representation formats. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/python-color-converter/' },
  keywords: ['python color converter', 'python color converter converter', 'python color converter tool', 'python color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/python-color-converter/',
    title: 'Python Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert python color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Python Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert python color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
