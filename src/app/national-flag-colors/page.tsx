import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'National Flag Colors — Pick Colors from National Flags',
  description: 'Browse national flag colors for countries around the world. Pick colors directly from flag images, copy HEX, RGB and HSL values, and discover flag palettes.',
  alternates: { canonical: '/national-flag-colors/' },
  keywords: ['flag colors', 'country flag colors', 'national flag colors', 'flag color codes', 'flag color reference'],
  openGraph: {
    url: 'https://www.colorkits.net/national-flag-colors/',
    title: 'National Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
  twitter: {
    title: 'National Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
