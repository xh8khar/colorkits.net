import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COLLEGE_BASEBALL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = COLLEGE_BASEBALL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'College Baseball Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `${total} college baseball teams with their logos and colors gathered here. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, and open a team page for more.`,
  alternates: { canonical: '/college-baseball-team-colors/' },
  keywords: ['college baseball colors', 'college baseball color codes', 'ncaa baseball colors', 'college baseball logo colors', 'lsu tigers colors', 'college baseball team colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'College Baseball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} College Baseball teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/college-baseball-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'College Baseball Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} College Baseball teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="college-baseball"
      title="College Baseball Team Colors"
      description={`${total} college baseball teams, each with a logo and palette already sampled. Click one to pick colors, copy the values you need, or open a school page for the full set.`}
    />
  )
}
