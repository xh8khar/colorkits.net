import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Apple Brand Colors - Free Online Color Tool',
  description: 'Browse and explore apple brand colors for your design projects. Free online reference tool for designers and developers. Find and copy exact brand color values with HEX, RGB, and HSL codes.',
  alternates: { canonical: '/apple-colors/' },
  keywords: ['apple colors', 'apple colors tool', 'apple colors online', 'apple colors color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/apple-colors/',
    title: 'Apple Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore apple brand colors for your design projects.',
  },
  twitter: {
    title: 'Apple Brand Colors - Free Online Color Tool | ColorKits',
    description: 'Browse and explore apple brand colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
