import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Flutter Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Flutter Color constructor syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/flutter-color-converter/' },
  keywords: ['flutter color converter', 'flutter color converter converter', 'flutter color converter tool', 'flutter color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/flutter-color-converter/',
    title: 'Flutter Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert flutter color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Flutter Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert flutter color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
