import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Instagram Brand Colors - Free Online Color Tool',
  description: 'Browse and explore instagram brand colors for your design projects. Free online reference tool for designers and developers. Find and copy exact brand color values with HEX, RGB, and HSL codes.',
  alternates: { canonical: '/instagram-colors/' },
  keywords: ['instagram colors', 'instagram colors tool', 'instagram colors online', 'instagram colors color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/instagram-colors/',
    title: 'Instagram Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore instagram brand colors for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Instagram Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore instagram brand colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
