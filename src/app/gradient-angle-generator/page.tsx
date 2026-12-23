import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Angle Generator - Free Online Color Tool',
  description: 'Create beautiful gradient angle with customizable colors and angles. Free online gradient angle generator for web developers and designers. Generate smooth color transitions with real-time preview and ready-to-use CSS code.',
  alternates: { canonical: '/gradient-angle-generator/' },
  keywords: ['gradient angle', 'gradient angle generator', 'css gradient angle', 'gradient direction', 'gradient degree'],
  openGraph: {
    url: 'https://www.colorkits.net/gradient-angle-generator/',
    title: 'Gradient Angle Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient angle with customizable colors and angles.',
  },
  twitter: {
    title: 'Gradient Angle Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient angle with customizable colors and angles.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
