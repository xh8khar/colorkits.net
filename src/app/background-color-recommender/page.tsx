import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Background Color Recommender - Free Online Color Tool',
  description: 'Find accessible background colors that work with your text colors. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/background-color-recommender/' },
  keywords: ['background color recommender', 'background color recommender tool', 'background color recommender online', 'background color recommender color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/background-color-recommender/',
    title: 'Background Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Find accessible background colors that work with your text colors.',
  },
  twitter: {
    title: 'Background Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Find accessible background colors that work with your text colors.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
