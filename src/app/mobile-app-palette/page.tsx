import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Mobile App Palette - Free Online Color Tool',
  description: 'Create mobile-optimized color palettes for iOS and Android apps. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/mobile-app-palette/' },
  keywords: ['mobile app palette', 'mobile app palette tool', 'mobile app palette online', 'mobile app palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/mobile-app-palette/',
    title: 'Mobile App Palette - Free Online Color Tool | ColorKits',
    description: 'Create mobile-optimized color palettes for iOS and Android apps.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Mobile App Palette - Free Online Color Tool | ColorKits',
    description: 'Create mobile-optimized color palettes for iOS and Android apps.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
