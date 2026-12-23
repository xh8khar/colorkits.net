import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CSS Variable Converter - Free Online Color Tool',
  description: 'Convert color values to and from CSS custom property syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/css-variable-converter/' },
  keywords: ['css variable converter', 'css variable converter converter', 'css variable converter tool', 'css variable converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/css-variable-converter/',
    title: 'CSS Variable Converter - Free Online Color Tool | ColorKits',
    description: 'Convert css variable converter between different color formats and systems.',
  },
  twitter: {
    title: 'CSS Variable Converter - Free Online Color Tool | ColorKits',
    description: 'Convert css variable converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
