import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Desaturate Color - Free Online Color Tool',
  description: 'Convert colors to desaturated with adjustable intensity. Free online desaturate color for designers and developers. Create desaturated versions of any color with real-time preview and multiple format output.',
  alternates: { canonical: '/desaturate-color/' },
  keywords: ['desaturate color', 'desaturate color tool', 'desaturated converter', 'color to desaturated', 'desaturated effect'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/desaturate-color/',
    title: 'Desaturate Color - Free Online Color Tool | ColorKits',
    description: 'Convert colors to desaturated with adjustable intensity.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Desaturate Color - Free Online Color Tool | ColorKits',
    description: 'Convert colors to desaturated with adjustable intensity.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
