import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { FOOTBALL_TEAMS } from '@/lib/teamData'
import { SITE_URL } from '@/lib/site'

const total = FOOTBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Football Team Colors — Pick Colors from Club Crests & Logos',
  description: `Every club crest, national badge and youth side we could find — ${total} football teams in one place. Click a crest to sample exact colors, copy HEX, RGB, HSL or CMYK, and open a full color page for any team.`,
  alternates: { canonical: '/football-team-colors/' },
  keywords: ['football team colors', 'football club colors', 'soccer team colors', 'team color codes', 'football logo colors', 'club crest colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Football Team Colors — Pick Colors from Club Crests | ColorKits',
    description: `Browse colors for ${total} football teams and pick exact colors from club crests.`,
    url: `${SITE_URL}/football-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Football Team Colors — Pick Colors from Club Crests | ColorKits',
    description: `Browse colors for ${total} football teams and pick exact colors from club crests.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      title="Football Team Colors"
      description={`${total} football clubs, national teams and youth sides, all with their colors already pulled from the crests. Click one to sample any pixel, copy the HEX, RGB, HSL or CMYK values, and open a full color page for that team.`}
    />
  )
}
