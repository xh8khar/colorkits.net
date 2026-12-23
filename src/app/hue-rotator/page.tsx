import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Hue Rotator - Free Online Color Tool',
  description: 'Rotate the hue of any color around the color wheel. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/hue-rotator/' },
  keywords: ['hue rotator', 'hue rotator tool', 'hue rotator online', 'hue rotator color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/hue-rotator/',
    title: 'Hue Rotator - Free Online Color Tool | ColorKits',
    description: 'Rotate the hue of any color around the color wheel.',
  },
  twitter: {
    title: 'Hue Rotator - Free Online Color Tool | ColorKits',
    description: 'Rotate the hue of any color around the color wheel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
