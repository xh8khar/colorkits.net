import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Kotlin Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Kotlin Android Color syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/kotlin-color-converter/' },
  keywords: ['kotlin color converter', 'kotlin color converter converter', 'kotlin color converter tool', 'kotlin color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/kotlin-color-converter/',
    title: 'Kotlin Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert kotlin color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Kotlin Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert kotlin color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
