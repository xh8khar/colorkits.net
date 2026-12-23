import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { MLB_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = MLB_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'MLB Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `All ${total} MLB teams with logos and color palettes ready to sample. Click a logo to pick exact pixels, copy HEX, RGB, HSL or CMYK, and open a team page for the full breakdown.`,
  alternates: { canonical: '/mlb-team-colors/' },
  keywords: ['mlb team colors', 'mlb color codes', 'baseball team colors', 'mlb logo colors', 'new york yankees colors', 'los angeles dodgers colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'MLB Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} MLB teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/mlb-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'MLB Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} MLB teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="mlb"
      title="MLB Team Colors"
      description={`${total} MLB teams, one page. Click any logo to sample colors straight from the artwork, copy what you need, or open a team page for HSV, CMYK and CSS.`}
    />
  )
}
