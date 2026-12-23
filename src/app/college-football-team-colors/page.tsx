import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COLLEGE_FOOTBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = COLLEGE_FOOTBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'College Football Team Colors — FBS Logos & Color Codes',
  description: `Explore colors for ${total} FBS college football teams. Click any team logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse school palettes.`,
  alternates: { canonical: '/college-football-team-colors/' },
  keywords: ['college football team colors', 'college football color codes', 'NCAA football colors', 'FBS team colors', 'college football logo colors', 'Alabama Crimson Tide colors', 'Ohio State Buckeyes colors'],
  openGraph: {
    title: 'College Football Team Colors — FBS Logos | ColorKits',
    description: `Browse colors for ${total} FBS college football teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/college-football-team-colors/`,
  },
  twitter: {
    title: 'College Football Team Colors — FBS Logos | ColorKits',
    description: `Browse colors for ${total} FBS college football teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="college-football"
      title="College Football Team Colors"
      description={`Explore colors for ${total} FBS college football teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
