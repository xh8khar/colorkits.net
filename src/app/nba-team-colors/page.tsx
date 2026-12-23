import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NBA_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NBA_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NBA Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Explore colors for all ${total} NBA teams. Click any team logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse NBA team palettes.`,
  alternates: { canonical: '/nba-team-colors/' },
  keywords: ['NBA team colors', 'NBA team color codes', 'NBA logo colors', 'basketball team colors', 'NBA palette', 'Los Angeles Lakers colors', 'Boston Celtics colors'],
  openGraph: {
    title: 'NBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NBA teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nba-team-colors/`,
  },
  twitter: {
    title: 'NBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NBA teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nba"
      title="NBA Team Colors"
      description={`Explore colors for all ${total} NBA teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
