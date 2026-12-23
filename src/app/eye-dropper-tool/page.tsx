import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Eye Dropper Tool - Free Online Color Tool',
  description: 'Use an eye dropper tool to pick colors from anywhere on screen. Free online eye dropper for designers and developers to sample and capture exact color values.',
  alternates: { canonical: '/eye-dropper-tool/' },
  keywords: ['eye dropper tool', 'eye dropper tool tool', 'eye dropper tool online', 'eye dropper tool color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/eye-dropper-tool/',
    title: 'Eye Dropper Tool - Free Online Color Tool | ColorKits',
    description: 'Use an eye dropper tool to pick colors from anywhere on screen.',
  },
  twitter: {
    title: 'Eye Dropper Tool - Free Online Color Tool | ColorKits',
    description: 'Use an eye dropper tool to pick colors from anywhere on screen.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
