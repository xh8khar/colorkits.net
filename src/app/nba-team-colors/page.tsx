import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NBA_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NBA_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NBA Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `All ${total} NBA teams, logos and palettes in one spot. Click a logo to sample colors straight from the artwork, copy HEX, RGB, HSL or CMYK, or open a team page for the full breakdown.`,
  alternates: { canonical: '/nba-team-colors/' },
  keywords: ['NBA team colors', 'NBA team color codes', 'NBA logo colors', 'basketball team colors', 'NBA palette', 'Los Angeles Lakers colors', 'Boston Celtics colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'NBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NBA teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nba-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'NBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NBA teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nba"
      title="NBA Team Colors"
      description={`Every NBA team is here — ${total} logos with their colors already sampled. Click a logo to pick any pixel, copy HEX, RGB, HSL or CMYK, and open a team page when you want the whole picture.`}
    />
  )
}
