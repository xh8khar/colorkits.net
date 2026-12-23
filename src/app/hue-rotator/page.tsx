import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Hue Rotator - Free Online Color Tool',
  description: 'Rotate the hue of any color around the color wheel. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/hue-rotator/' },
  keywords: ['hue rotator', 'hue rotator tool', 'hue rotator online', 'hue rotator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hue-rotator/',
    title: 'Hue Rotator - Free Online Color Tool | ColorKits',
    description: 'Rotate the hue of any color around the color wheel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Hue Rotator - Free Online Color Tool | ColorKits',
    description: 'Rotate the hue of any color around the color wheel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
