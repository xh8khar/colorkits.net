import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Lighten Color - Free Online Color Tool',
  description: 'Lighten any color by a specified percentage amount. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/lighten-color/' },
  keywords: ['lighten color', 'lighten color tool', 'lighten color online', 'lighten color color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/lighten-color/',
    title: 'Lighten Color - Free Online Color Tool | ColorKits',
    description: 'Lighten any color by a specified percentage amount.',
  },
  twitter: {
    title: 'Lighten Color - Free Online Color Tool | ColorKits',
    description: 'Lighten any color by a specified percentage amount.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
