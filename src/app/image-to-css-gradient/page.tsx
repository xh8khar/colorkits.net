import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image to CSS Gradient - Free Online Color Tool',
  description: 'Convert image colors into CSS gradient code automatically. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/image-to-css-gradient/' },
  keywords: ['image to css gradient', 'image to css gradient tool', 'image to css gradient online', 'image to css gradient color tool'],
  openGraph: {
    url: 'https://www.colorkits.net/image-to-css-gradient/',
    title: 'Image to CSS Gradient - Free Online Color Tool | ColorKits',
    description: 'Convert image colors into CSS gradient code automatically.',
  },
  twitter: {
    title: 'Image to CSS Gradient - Free Online Color Tool | ColorKits',
    description: 'Convert image colors into CSS gradient code automatically.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
