import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Android Colors XML Generator - Free Online Color Tool',
  description: 'Generate android colors xml for your design projects. Free online android colors xml with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/android-colors-xml-generator/' },
  keywords: ['android colors xml', 'android colors xml generator', 'android colors xml tool', 'android colors xml online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/android-colors-xml-generator/',
    title: 'Android Colors XML Generator - Free Online Color Tool | ColorKits',
    description: 'Generate android colors xml for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Android Colors XML Generator - Free Online Color Tool | ColorKits',
    description: 'Generate android colors xml for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
