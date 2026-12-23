import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLab Color Picker - Free Online Color Tool',
  description: 'Pick OKLab color space values with an interactive picker. Free online OKLab color picker for perceptually uniform color selection in modern design workflows.',
  alternates: { canonical: '/oklab-color-picker/' },
  keywords: ['oklab color picker', 'oklab color picker tool', 'oklab color picker online', 'oklab color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklab-color-picker/',
    title: 'OKLab Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick OKLab color space values with an interactive picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLab Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick OKLab color space values with an interactive picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
