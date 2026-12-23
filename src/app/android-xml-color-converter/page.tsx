import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Android XML Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from Android XML color resource format. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/android-xml-color-converter/' },
  keywords: ['android xml color converter', 'android xml color converter converter', 'android xml color converter tool', 'android xml color converter online', 'color converter'],
  openGraph: {
    url: 'https://www.colorkits.net/android-xml-color-converter/',
    title: 'Android XML Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert android xml color converter between different color formats and systems.',
  },
  twitter: {
    title: 'Android XML Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert android xml color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
