import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { WOMENS_COLLEGE_BASKETBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = WOMENS_COLLEGE_BASKETBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Women’s College Basketball Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} women’s college basketball teams with logos and color palettes in one spot. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or open a school page.`,
  alternates: { canonical: '/womens-college-basketball-team-colors/' },
  keywords: ['women’s college basketball colors', 'womens college basketball color codes', 'ncaa women’s basketball colors', 'uconn huskies colors', 'college basketball logo colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Women’s College Basketball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Basketball teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/womens-college-basketball-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Women’s College Basketball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Basketball teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="womens-college-basketball"
      title="Women’s College Basketball Team Colors"
      description={`${total} women’s college basketball teams with logos and colors ready to pick from. Click a logo to sample any pixel, copy the codes, and open a team page for the full story.`}
    />
  )
}
