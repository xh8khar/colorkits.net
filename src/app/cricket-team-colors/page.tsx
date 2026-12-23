import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { CRICKET_TEAMS } from '@/lib/cricketData'
import { SITE_URL } from '@/lib/site'

const total = CRICKET_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Cricket Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Explore colors for ${total} cricket teams, including international sides, women’s teams and franchise leagues. Click any logo to pick exact pixel colors and copy HEX, RGB, HSL and CMYK values.`,
  alternates: { canonical: '/cricket-team-colors/' },
  keywords: ['cricket team colors', 'cricket logo colors', 'cricket team color codes', 'international cricket colors', 'IPL team colors', 'cricket palette'],
  openGraph: {
    title: 'Cricket Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} cricket teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/cricket-team-colors/`,
  },
  twitter: {
    title: 'Cricket Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} cricket teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="cricket"
      title="Cricket Team Colors"
      description={`Explore colors for ${total} international and domestic cricket teams. Click any team logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
