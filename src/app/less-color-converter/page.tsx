import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Less Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from LESS variable and function syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/less-color-converter/' },
  keywords: ['less color converter', 'less color converter converter', 'less color converter tool', 'less color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/less-color-converter/',
    title: 'Less Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert less color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Less Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert less color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
