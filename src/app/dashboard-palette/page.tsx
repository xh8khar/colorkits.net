import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dashboard Palette - Free Online Color Tool',
  description: 'Generate data-friendly color palettes for dashboards and analytics. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/dashboard-palette/' },
  keywords: ['dashboard palette', 'dashboard palette tool', 'dashboard palette online', 'dashboard palette color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/dashboard-palette/',
    title: 'Dashboard Palette - Free Online Color Tool | ColorKits',
    description: 'Generate data-friendly color palettes for dashboards and analytics.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Dashboard Palette - Free Online Color Tool | ColorKits',
    description: 'Generate data-friendly color palettes for dashboards and analytics.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
