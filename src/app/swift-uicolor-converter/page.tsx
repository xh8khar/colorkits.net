import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Swift Uicolor Converter - Free Online Color Tool',
  description: 'Convert colors to and from Swift UIColor initializer syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/swift-uicolor-converter/' },
  keywords: ['swift uicolor converter', 'swift uicolor converter converter', 'swift uicolor converter tool', 'swift uicolor converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/swift-uicolor-converter/',
    title: 'Swift Uicolor Converter - Free Online Color Tool | ColorKits',
    description: 'Convert swift uicolor converter between different color formats and systems.',
  },
  twitter: {
    title: 'Swift Uicolor Converter - Free Online Color Tool | ColorKits',
    description: 'Convert swift uicolor converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
