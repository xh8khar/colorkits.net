import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Eye Dropper Tool - Free Online Color Tool',
  description: 'Use an eye dropper tool to pick colors from anywhere on screen. Free online eye dropper for designers and developers to sample and capture exact color values.',
  alternates: { canonical: '/eye-dropper-tool/' },
  keywords: ['eye dropper tool', 'eye dropper tool tool', 'eye dropper tool online', 'eye dropper tool color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/eye-dropper-tool/',
    title: 'Eye Dropper Tool - Free Online Color Tool | ColorKits',
    description: 'Use an eye dropper tool to pick colors from anywhere on screen.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Eye Dropper Tool - Free Online Color Tool | ColorKits',
    description: 'Use an eye dropper tool to pick colors from anywhere on screen.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
