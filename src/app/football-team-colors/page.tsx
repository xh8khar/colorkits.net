import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { FOOTBALL_TEAMS } from '@/lib/teamData'
import { SITE_URL } from '@/lib/site'

const total = FOOTBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Football Team Colors — Pick Colors from Club Crests & Logos',
  description: `Explore official colors for ${total} football teams and clubs. Click any team crest to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse team palettes.`,
  alternates: { canonical: '/football-team-colors/' },
  keywords: ['football team colors', 'football club colors', 'soccer team colors', 'team color codes', 'football logo colors', 'club crest colors'],
  openGraph: {
    title: 'Football Team Colors — Pick Colors from Club Crests | ColorKits',
    description: `Browse colors for ${total} football teams and pick exact colors from club crests.`,
    url: `${SITE_URL}/football-team-colors/`,
  },
  twitter: {
    title: 'Football Team Colors — Pick Colors from Club Crests | ColorKits',
    description: `Browse colors for ${total} football teams and pick exact colors from club crests.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      title="Football Team Colors"
      description={`Explore colors for ${total} football clubs, national teams and youth sides. Click any crest image to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
