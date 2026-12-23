import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NBA_G_LEAGUE_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NBA_G_LEAGUE_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NBA G League Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} NBA G League teams with logos and colors collected together. Click any logo to sample a pixel, copy HEX, RGB, HSL or CMYK, and open a team page for the full breakdown.`,
  alternates: { canonical: '/nba-g-league-team-colors/' },
  keywords: ['nba g league colors', 'g league team colors', 'nba g league logo colors', 'g league color codes', 'nba development league colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'NBA G League Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} NBA G League teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nba-g-league-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'NBA G League Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} NBA G League teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nba-g-league"
      title="NBA G League Team Colors"
      description={`${total} NBA G League teams with logos and palettes you can sample on the spot. Pick any pixel, copy the values you want, or open a team page for more.`}
    />
  )
}
