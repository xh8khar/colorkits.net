import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NHL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NHL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NHL Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Explore colors for all ${total} NHL teams. Click any team logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse NHL team palettes.`,
  alternates: { canonical: '/nhl-team-colors/' },
  keywords: ['NHL team colors', 'NHL team color codes', 'NHL logo colors', 'hockey team colors', 'NHL palette', 'Toronto Maple Leafs colors', 'Montreal Canadiens colors'],
  openGraph: {
    title: 'NHL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NHL teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nhl-team-colors/`,
  },
  twitter: {
    title: 'NHL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NHL teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nhl"
      title="NHL Team Colors"
      description={`Explore colors for all ${total} NHL teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
