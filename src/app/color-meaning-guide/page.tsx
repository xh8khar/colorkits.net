import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Meaning Guide - Free Online Color Tool',
  description: 'Browse and explore color meaning guide for your design projects. Free online color meaning guide reference tool for designers and developers. Find colors with search, filter, and copy-ready color values.',
  alternates: { canonical: '/color-meaning-guide/' },
  keywords: ['color meaning guide', 'color meaning guide reference', 'color meaning guide library', 'color meaning guide online', 'color reference'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-meaning-guide/',
    title: 'Color Meaning Guide - Free Online Color Tool | ColorKits',
    description: 'Browse and explore color meaning guide for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Meaning Guide - Free Online Color Tool | ColorKits',
    description: 'Browse and explore color meaning guide for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
