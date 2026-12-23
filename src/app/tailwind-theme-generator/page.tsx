import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tailwind Theme Generator - Free Online Color Tool',
  description: 'Generate tailwind theme for your projects. Free online tailwind theme with customizable options. Create complete color schemes for applications and websites with real-time preview.',
  alternates: { canonical: '/tailwind-theme-generator/' },
  keywords: ['tailwind theme', 'tailwind theme generator', 'theme generator', 'color theme generator', 'tailwind theme theme'],
  openGraph: {
    url: 'https://www.colorkits.net/tailwind-theme-generator/',
    title: 'Tailwind Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind theme for your projects.',
  },
  twitter: {
    title: 'Tailwind Theme Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind theme for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
