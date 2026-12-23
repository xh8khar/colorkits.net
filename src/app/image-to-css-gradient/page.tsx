import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image to CSS Gradient - Free Online Color Tool',
  description: 'Convert image colors into CSS gradient code automatically. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/image-to-css-gradient/' },
  keywords: ['image to css gradient', 'image to css gradient tool', 'image to css gradient online', 'image to css gradient color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/image-to-css-gradient/',
    title: 'Image to CSS Gradient - Free Online Color Tool | ColorKits',
    description: 'Convert image colors into CSS gradient code automatically.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Image to CSS Gradient - Free Online Color Tool | ColorKits',
    description: 'Convert image colors into CSS gradient code automatically.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
