import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'WCAG Contrast Checker - Free Online Color Tool',
  description: 'Check color contrast against WCAG accessibility standards. Free online wcag contrast checker for web developers and designers. Ensure your designs meet WCAG 2.2 AA and AAA requirements with detailed pass/fail analysis.',
  alternates: { canonical: '/wcag-contrast-checker/' },
  keywords: ['wcag contrast checker', 'wcag contrast checker tool', 'web accessibility contrast', 'wcag 2.2 compliance', 'accessibility checker'],
  openGraph: {
    url: 'https://www.colorkits.net/wcag-contrast-checker/',
    title: 'WCAG Contrast Checker - Free Online Color Tool | ColorKits',
    description: 'Check color contrast against WCAG accessibility standards.',
  },
  twitter: {
    title: 'WCAG Contrast Checker - Free Online Color Tool | ColorKits',
    description: 'Check color contrast against WCAG accessibility standards.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
