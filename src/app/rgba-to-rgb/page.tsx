import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGBA to RGB Converter - Free Online Color Tool',
  description: 'Drop the alpha channel from RGBA colors and get clean RGB values. Free RGBA to RGB converter with live preview and copy-ready output.',
  alternates: { canonical: '/rgba-to-rgb/' },
  keywords: ['rgba to rgb', 'rgba to rgb converter', 'convert rgba to rgb', 'strip alpha', 'rgb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgba-to-rgb/',
    title: 'RGBA to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA colors to RGB by removing the alpha channel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGBA to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA colors to RGB by removing the alpha channel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
