import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Psychological Colors Guide - Free Online Color Tool',
  description: 'Browse and explore psychological colors guide for your design projects. Free online psychological colors guide reference tool for designers and developers. Find colors with search, filter, and copy-ready color values.',
  alternates: { canonical: '/psychological-colors-guide/' },
  keywords: ['psychological colors guide', 'psychological colors guide reference', 'psychological colors guide library', 'psychological colors guide online', 'color reference'],
  openGraph: {
    url: 'https://www.colorkits.net/psychological-colors-guide/',
    title: 'Psychological Colors Guide - Free Online Color Tool | ColorKits',
    description: 'Browse and explore psychological colors guide for your design projects.',
  },
  twitter: {
    title: 'Psychological Colors Guide - Free Online Color Tool | ColorKits',
    description: 'Browse and explore psychological colors guide for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
