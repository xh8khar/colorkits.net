import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COLLEGE_BASKETBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = COLLEGE_BASKETBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'College Basketball Team Colors — Men’s Team Logos & Color Codes',
  description: `${total} men’s college basketball teams with logos and color palettes all in one spot. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or open a school page for more.`,
  alternates: { canonical: '/college-basketball-team-colors/' },
  keywords: ['college basketball team colors', 'college basketball color codes', 'NCAA basketball colors', 'men’s college basketball logos', 'Duke Blue Devils colors', 'Kentucky Wildcats colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'College Basketball Team Colors — Men’s Team Logos | ColorKits',
    description: `Browse colors for ${total} men’s college basketball teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/college-basketball-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'College Basketball Team Colors — Men’s Team Logos | ColorKits',
    description: `Browse colors for ${total} men’s college basketball teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="college-basketball"
      title="College Basketball Team Colors"
      description={`${total} men’s college basketball teams with logos and colors ready to pick from. Click a logo to sample any pixel, copy HEX, RGB, HSL or CMYK, and open a team page for the full set of codes.`}
    />
  )
}
