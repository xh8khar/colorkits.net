import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Four Color Gradient - Free Online Color Tool',
  description: 'Generate gradients using four colors for complex color transitions. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/four-color-gradient/' },
  keywords: ['four color gradient', 'four color gradient tool', 'four color gradient online', 'four color gradient color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/four-color-gradient/',
    title: 'Four Color Gradient - Free Online Color Tool | ColorKits',
    description: 'Generate gradients using four colors for complex color transitions.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Four Color Gradient - Free Online Color Tool | ColorKits',
    description: 'Generate gradients using four colors for complex color transitions.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
