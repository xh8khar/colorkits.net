import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Background Color Recommender - Free Online Color Tool',
  description: 'Find accessible background colors that work with your text colors. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/background-color-recommender/' },
  keywords: ['background color recommender', 'background color recommender tool', 'background color recommender online', 'background color recommender color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/background-color-recommender/',
    title: 'Background Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Find accessible background colors that work with your text colors.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Background Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Find accessible background colors that work with your text colors.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
