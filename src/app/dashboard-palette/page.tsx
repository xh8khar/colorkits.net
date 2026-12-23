import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dashboard Palette - Free Online Color Tool',
  description: 'Generate data-friendly color palettes for dashboards and analytics. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/dashboard-palette/' },
  keywords: ['dashboard palette', 'dashboard palette tool', 'dashboard palette online', 'dashboard palette color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/dashboard-palette/',
    title: 'Dashboard Palette - Free Online Color Tool | ColorKits',
    description: 'Generate data-friendly color palettes for dashboards and analytics.',
  },
  twitter: {
    title: 'Dashboard Palette - Free Online Color Tool | ColorKits',
    description: 'Generate data-friendly color palettes for dashboards and analytics.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
