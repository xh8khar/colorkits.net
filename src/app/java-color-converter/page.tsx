import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Java Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Java Color class instantiation. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/java-color-converter/' },
  keywords: ['java color converter', 'java color converter converter', 'java color converter tool', 'java color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/java-color-converter/',
    title: 'Java Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert java color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Java Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert java color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
