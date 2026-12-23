import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'C# Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from C# System.Drawing.Color syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/csharp-color-converter/' },
  keywords: ['csharp color converter', 'csharp color converter converter', 'csharp color converter tool', 'csharp color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/csharp-color-converter/',
    title: 'C# Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert csharp color converter between different color formats and systems.',
  },
  twitter: {
    title: 'C# Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert csharp color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
