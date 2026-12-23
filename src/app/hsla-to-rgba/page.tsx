import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSLA to RGBA Converter - Free Online Color Tool',
  description: 'Convert HSLA colors to RGBA for canvas, CSS and JavaScript work. Free HSLA to RGBA converter with live preview and manual color picker.',
  alternates: { canonical: '/hsla-to-rgba/' },
  keywords: ['hsla to rgba', 'hsla to rgba converter', 'convert hsla to rgba', 'alpha converter', 'rgba color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsla-to-rgba/',
    title: 'HSLA to RGBA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSLA colors to RGBA for canvas and CSS workflows.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSLA to RGBA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSLA colors to RGBA for canvas and CSS workflows.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
