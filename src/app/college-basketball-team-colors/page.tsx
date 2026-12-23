import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COLLEGE_BASKETBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = COLLEGE_BASKETBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'College Basketball Team Colors — Men’s Team Logos & Color Codes',
  description: `Explore colors for ${total} men’s college basketball teams. Click any team logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse school palettes.`,
  alternates: { canonical: '/college-basketball-team-colors/' },
  keywords: ['college basketball team colors', 'college basketball color codes', 'NCAA basketball colors', 'men’s college basketball logos', 'Duke Blue Devils colors', 'Kentucky Wildcats colors'],
  openGraph: {
    title: 'College Basketball Team Colors — Men’s Team Logos | ColorKits',
    description: `Browse colors for ${total} men’s college basketball teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/college-basketball-team-colors/`,
  },
  twitter: {
    title: 'College Basketball Team Colors — Men’s Team Logos | ColorKits',
    description: `Browse colors for ${total} men’s college basketball teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="college-basketball"
      title="College Basketball Team Colors"
      description={`Explore colors for ${total} men’s college basketball teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
