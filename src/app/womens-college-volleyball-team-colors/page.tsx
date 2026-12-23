import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { WOMENS_COLLEGE_VOLLEYBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = WOMENS_COLLEGE_VOLLEYBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Women’s College Volleyball Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} women’s college volleyball teams with logos and color palettes in one place. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, and open a team page for more.`,
  alternates: { canonical: '/womens-college-volleyball-team-colors/' },
  keywords: ['women’s college volleyball colors', 'college volleyball color codes', 'ncaa volleyball colors', 'college volleyball logo colors', 'nebraska volleyball colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Women’s College Volleyball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Volleyball teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/womens-college-volleyball-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Women’s College Volleyball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} Women’s College Volleyball teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="womens-college-volleyball"
      title="Women’s College Volleyball Team Colors"
      description={`${total} women’s college volleyball teams with logos and palettes already sampled. Click one to pick colors, copy the codes you need, and open a team page for the full set.`}
    />
  )
}
