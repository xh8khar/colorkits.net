import type { Metadata } from 'next'
import HomeContent from '@/components/home/HomeContent'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/',
    title: 'ColorKits — Free Online Color Tools for Developers',
    description: 'Free online color tools: converter, palette generator, contrast checker, and more. Browser-based color utilities. No server upload. 100% private.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'ColorKits — Free Online Color Tools',
    description: 'Free online color tools: converter, palette generator, contrast checker, and more. Browser-based color utilities. No server upload. 100% private.',
  },
}

export default function Home() {
  return <HomeContent />
}
