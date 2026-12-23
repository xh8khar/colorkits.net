import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSLA to HSL Converter - Free Online Color Tool',
  description: 'Remove transparency from HSLA colors and get plain HSL values. Free HSLA to HSL converter with instant output and manual color picker.',
  alternates: { canonical: '/hsla-to-hsl/' },
  keywords: ['hsla to hsl', 'hsla to hsl converter', 'convert hsla to hsl', 'remove alpha', 'hsl color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsla-to-hsl/',
    title: 'HSLA to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSLA colors to HSL by removing the alpha channel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSLA to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSLA colors to HSL by removing the alpha channel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
