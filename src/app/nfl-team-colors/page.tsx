import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NFL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NFL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NFL Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `All ${total} NFL teams with logos and color palettes ready to use. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or head to a team page for the full details.`,
  alternates: { canonical: '/nfl-team-colors/' },
  keywords: ['NFL team colors', 'NFL team color codes', 'NFL logo colors', 'American football team colors', 'NFL palette', 'Dallas Cowboys colors', 'Kansas City Chiefs colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'NFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NFL teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nfl-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'NFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NFL teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nfl"
      title="NFL Team Colors"
      description={`${total} NFL teams, one page. Click a logo to sample colors directly from the artwork, copy the values that work for you, or open a team's page for HSV, CMYK, CSS and more.`}
    />
  )
}
