import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COLLEGE_FOOTBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = COLLEGE_FOOTBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'College Football Team Colors — FBS Logos & Color Codes',
  description: `${total} FBS college football teams with their logos and colors in one place. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or open a school page for the full breakdown.`,
  alternates: { canonical: '/college-football-team-colors/' },
  keywords: ['college football team colors', 'college football color codes', 'NCAA football colors', 'FBS team colors', 'college football logo colors', 'Alabama Crimson Tide colors', 'Ohio State Buckeyes colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'College Football Team Colors — FBS Logos | ColorKits',
    description: `Browse colors for ${total} FBS college football teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/college-football-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'College Football Team Colors — FBS Logos | ColorKits',
    description: `Browse colors for ${total} FBS college football teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="college-football"
      title="College Football Team Colors"
      description={`${total} FBS college football teams, each with a logo and palette already sampled. Click one to pick pixels, copy the HEX, RGB, HSL or CMYK values, and open a team page whenever you need the full story.`}
    />
  )
}
