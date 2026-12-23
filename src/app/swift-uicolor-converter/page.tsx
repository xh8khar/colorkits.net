import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Swift Uicolor Converter - Free Online Color Tool',
  description: 'Convert colors to and from Swift UIColor initializer syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/swift-uicolor-converter/' },
  keywords: ['swift uicolor converter', 'swift uicolor converter converter', 'swift uicolor converter tool', 'swift uicolor converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/swift-uicolor-converter/',
    title: 'Swift Uicolor Converter - Free Online Color Tool | ColorKits',
    description: 'Convert swift uicolor converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Swift Uicolor Converter - Free Online Color Tool | ColorKits',
    description: 'Convert swift uicolor converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
