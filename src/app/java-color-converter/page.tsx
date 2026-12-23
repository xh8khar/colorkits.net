import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Java Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Java Color class instantiation. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/java-color-converter/' },
  keywords: ['java color converter', 'java color converter converter', 'java color converter tool', 'java color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/java-color-converter/',
    title: 'Java Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert java color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Java Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert java color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
