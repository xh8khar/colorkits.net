import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { WOMENS_COLLEGE_HOCKEY_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = WOMENS_COLLEGE_HOCKEY_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Women’s College Hockey Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} women’s college hockey teams with logos and color palettes collected together. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or open a team page.`,
  alternates: { canonical: '/womens-college-hockey-team-colors/' },
  keywords: ['women’s college hockey colors', 'womens college hockey color codes', 'ncaa women’s hockey colors', 'college hockey logo colors', 'wisconsin badgers hockey colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Women’s College Hockey Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Hockey teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/womens-college-hockey-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Women’s College Hockey Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Hockey teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="womens-college-hockey"
      title="Women’s College Hockey Team Colors"
      description={`${total} women’s college hockey teams, with logos and colors ready to pick from. Click a logo to sample any pixel, copy what you need, and open a team page for more.`}
    />
  )
}
