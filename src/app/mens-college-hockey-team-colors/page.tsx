import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { MENS_COLLEGE_HOCKEY_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = MENS_COLLEGE_HOCKEY_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Men’s College Hockey Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} men’s college hockey teams with logos and color palettes ready to sample. Click a logo to pick exact pixels, copy HEX, RGB, HSL or CMYK, and open a team page for CSS and more.`,
  alternates: { canonical: '/mens-college-hockey-team-colors/' },
  keywords: ['men’s college hockey colors', 'college hockey color codes', 'ncaa hockey colors', 'college hockey logo colors', 'denver pioneers colors', 'boston college hockey colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Men’s College Hockey Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Men’s College Hockey teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/mens-college-hockey-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Men’s College Hockey Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Men’s College Hockey teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="mens-college-hockey"
      title="Men’s College Hockey Team Colors"
      description={`${total} men’s college hockey teams with logos and palettes in one place. Click any logo to sample a pixel, copy the codes, or open a team page for the details.`}
    />
  )
}
