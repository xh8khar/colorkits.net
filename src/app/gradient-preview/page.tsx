import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Preview Tool - Free Online Color Tool',
  description: 'Create beautiful gradient preview with customizable options. Free online gradient preview generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-preview/' },
  keywords: ['gradient preview', 'css gradient preview', 'gradient live preview', 'gradient visualizer', 'gradient tester'],
  openGraph: {
    url: 'https://www.colorkits.net/gradient-preview/',
    title: 'Gradient Preview Tool - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient preview with customizable options.',
  },
  twitter: {
    title: 'Gradient Preview Tool - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient preview with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
