import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Material Color Converter - Free Online Color Tool',
  description: 'Convert Material Design color names to their corresponding hex codes. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/material-color-converter/' },
  keywords: ['material color converter', 'material color converter converter', 'material color converter tool', 'material color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/material-color-converter/',
    title: 'Material Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert material color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Material Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert material color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
