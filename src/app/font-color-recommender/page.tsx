import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Font Color Recommender - Free Online Color Tool',
  description: 'Get accessible font color recommendations for any background color. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/font-color-recommender/' },
  keywords: ['font color recommender', 'font color recommender tool', 'font color recommender online', 'font color recommender color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/font-color-recommender/',
    title: 'Font Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Get accessible font color recommendations for any background color.',
  },
  twitter: {
    title: 'Font Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Get accessible font color recommendations for any background color.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
