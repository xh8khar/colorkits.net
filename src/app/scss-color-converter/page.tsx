import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'SCSS Color Converter - Free Online Color Tool',
  description: 'Convert colors to and from SCSS variable and function syntax. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/scss-color-converter/' },
  keywords: ['scss color converter', 'scss color converter converter', 'scss color converter tool', 'scss color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/scss-color-converter/',
    title: 'SCSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert scss color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'SCSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert scss color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
