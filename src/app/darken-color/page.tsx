import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Darken Color - Free Online Color Tool',
  description: 'Darken any color by a specified percentage amount. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/darken-color/' },
  keywords: ['darken color', 'darken color tool', 'darken color online', 'darken color color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/darken-color/',
    title: 'Darken Color - Free Online Color Tool | ColorKits',
    description: 'Darken any color by a specified percentage amount.',
  },
  twitter: {
    title: 'Darken Color - Free Online Color Tool | ColorKits',
    description: 'Darken any color by a specified percentage amount.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
