import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CSS Color Converter - Free Online Color Tool',
  description: 'Convert between all CSS color formats including named colors and functions. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/css-color-converter/' },
  keywords: ['css color converter', 'css color converter converter', 'css color converter tool', 'css color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/css-color-converter/',
    title: 'CSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert css color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CSS Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert css color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
