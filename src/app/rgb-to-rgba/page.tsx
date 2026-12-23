import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to RGBA Converter - Free Online Color Tool',
  description: 'Add an alpha channel to RGB colors with this RGB to RGBA converter. Free, browser-based tool with live preview and manual color picker.',
  alternates: { canonical: '/rgb-to-rgba/' },
  keywords: ['rgb to rgba', 'rgb to rgba converter', 'convert rgb to rgba', 'rgba converter', 'alpha channel'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-rgba/',
    title: 'RGB to RGBA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB colors to RGBA with an alpha channel instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to RGBA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB colors to RGBA with an alpha channel instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
