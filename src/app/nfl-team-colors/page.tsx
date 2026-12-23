import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NFL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NFL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NFL Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Explore colors for all ${total} NFL teams. Click any team logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse NFL team palettes.`,
  alternates: { canonical: '/nfl-team-colors/' },
  keywords: ['NFL team colors', 'NFL team color codes', 'NFL logo colors', 'American football team colors', 'NFL palette', 'Dallas Cowboys colors', 'Kansas City Chiefs colors'],
  openGraph: {
    title: 'NFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NFL teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nfl-team-colors/`,
  },
  twitter: {
    title: 'NFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NFL teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nfl"
      title="NFL Team Colors"
      description={`Explore colors for all ${total} NFL teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
