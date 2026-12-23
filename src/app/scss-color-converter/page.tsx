import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'SCSS Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from SCSS variable and function syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/scss-color-converter/' },
  keywords: ['scss color converter', 'scss color converter converter', 'scss color converter tool', 'scss color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/scss-color-converter/',
    title: 'SCSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert scss color converter between different color formats and systems.',
  },
  twitter: {
    title: 'SCSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert scss color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
