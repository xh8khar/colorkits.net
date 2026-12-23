import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'
import { NATIONAL_TEAMS } from '@/lib/nationalTeamData'

const total = NATIONAL_TEAMS.length

export const metadata: Metadata = {
  title: 'FIFA Team Colors — National Football Team Logos & Color Codes',
  description: `Browse logos and color codes for ${total} national football teams. Pick colors from country crests, copy HEX, RGB and HSL values, and explore every FIFA team palette.`,
  alternates: { canonical: '/fifa-team-colors/' },
  keywords: ['fifa team colors', 'national football team colors', 'fifa national team logos', 'country football team colors', 'world cup team colors', 'national team color codes'],
  openGraph: {
    url: 'https://www.colorkits.net/fifa-team-colors/',
    title: 'FIFA Team Colors — National Football Team Logos & Color Codes | ColorKits',
    description: `Browse logos and color codes for ${total} national football teams, including senior, women’s and youth sides.`,
  },
  twitter: {
    title: 'FIFA Team Colors — National Football Team Logos & Color Codes | ColorKits',
    description: `Browse logos and color codes for ${total} national football teams.`,
  },
}

export default function Page() {
  return <ToolPageClient />
}
