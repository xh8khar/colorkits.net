import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'eCommerce Palette - Free Online Color Tool',
  description: 'Create conversion-optimized color palettes for ecommerce stores. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/ecommerce-palette/' },
  keywords: ['ecommerce palette', 'ecommerce palette tool', 'ecommerce palette online', 'ecommerce palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/ecommerce-palette/',
    title: 'eCommerce Palette - Free Online Color Tool | ColorKits',
    description: 'Create conversion-optimized color palettes for ecommerce stores.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'eCommerce Palette - Free Online Color Tool | ColorKits',
    description: 'Create conversion-optimized color palettes for ecommerce stores.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
