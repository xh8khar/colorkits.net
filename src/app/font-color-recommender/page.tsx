import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Font Color Recommender - Free Online Color Tool',
  description: 'Get accessible font color recommendations for any background color. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/font-color-recommender/' },
  keywords: ['font color recommender', 'font color recommender tool', 'font color recommender online', 'font color recommender color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/font-color-recommender/',
    title: 'Font Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Get accessible font color recommendations for any background color.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Font Color Recommender - Free Online Color Tool | ColorKits',
    description: 'Get accessible font color recommendations for any background color.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
