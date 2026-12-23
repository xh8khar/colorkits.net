import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Screen Blend Generator - Free Online Color Tool',
  description: 'Generate screen blend for your design projects. Free online screen blend with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/screen-blend-generator/' },
  keywords: ['screen blend', 'screen blend generator', 'screen blend tool', 'screen blend online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/screen-blend-generator/',
    title: 'Screen Blend Generator - Free Online Color Tool | ColorKits',
    description: 'Generate screen blend for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Screen Blend Generator - Free Online Color Tool | ColorKits',
    description: 'Generate screen blend for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
