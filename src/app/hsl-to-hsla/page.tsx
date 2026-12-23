import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSL to HSLA Converter - Free Online Color Tool',
  description: 'Convert HSL colors to HSLA with an alpha channel included. Free online HSL to HSLA converter with live preview and manual color picker.',
  alternates: { canonical: '/hsl-to-hsla/' },
  keywords: ['hsl to hsla', 'hsl to hsla converter', 'convert hsl to hsla', 'hsla converter', 'alpha color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsl-to-hsla/',
    title: 'HSL to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to HSLA with alpha transparency instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSL to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSL colors to HSLA with alpha transparency instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
