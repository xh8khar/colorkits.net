import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'eCommerce Palette - Free Online Color Tool',
  description: 'Create conversion-optimized color palettes for ecommerce stores. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/ecommerce-palette/' },
  keywords: ['ecommerce palette', 'ecommerce palette tool', 'ecommerce palette online', 'ecommerce palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/ecommerce-palette/',
    title: 'eCommerce Palette - Free Online Color Tool | ColorKits',
    description: 'Create conversion-optimized color palettes for ecommerce stores.',
  },
  twitter: {
    title: 'eCommerce Palette - Free Online Color Tool | ColorKits',
    description: 'Create conversion-optimized color palettes for ecommerce stores.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
