import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'
import { NATIONAL_TEAMS } from '@/lib/nationalTeamData'

const total = NATIONAL_TEAMS.length

export const metadata: Metadata = {
  title: 'FIFA Team Colors — National Football Team Logos & Color Codes',
  description: `${total} national football teams with logos and color codes in one place. Pick colors straight from the crests, copy HEX, RGB, HSL or CMYK, and explore every FIFA team palette.`,
  alternates: { canonical: '/fifa-team-colors/' },
  keywords: ['fifa team colors', 'national football team colors', 'fifa national team logos', 'country football team colors', 'world cup team colors', 'national team color codes'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/fifa-team-colors/',
    title: 'FIFA Team Colors — National Football Team Logos & Color Codes | ColorKits',
    description: `Browse logos and color codes for ${total} national football teams, including senior, women’s and youth sides.`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'FIFA Team Colors — National Football Team Logos & Color Codes | ColorKits',
    description: `Browse logos and color codes for ${total} national football teams.`,
  },
}

export default function Page() {
  return <ToolPageClient />
}
