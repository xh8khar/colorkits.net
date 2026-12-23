import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tailwind Color Converter - Free Online Color Tool',
  description: 'Convert between Tailwind CSS color names and their hex values. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/tailwind-color-converter/' },
  keywords: ['tailwind color converter', 'tailwind color converter converter', 'tailwind color converter tool', 'tailwind color converter online', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tailwind-color-converter/',
    title: 'Tailwind Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert tailwind color converter between different color formats and systems.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tailwind Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert tailwind color converter between different color formats and systems.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
