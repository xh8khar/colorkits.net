import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { NHL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = NHL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'NHL Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Every NHL team — all ${total} of them — with logos and palettes you can sample on the spot. Click a logo to pick exact pixels, copy HEX, RGB, HSL or CMYK, or open a full team page.`,
  alternates: { canonical: '/nhl-team-colors/' },
  keywords: ['NHL team colors', 'NHL team color codes', 'NHL logo colors', 'hockey team colors', 'NHL palette', 'Toronto Maple Leafs colors', 'Montreal Canadiens colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'NHL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NHL teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/nhl-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'NHL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for all ${total} NHL teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="nhl"
      title="NHL Team Colors"
      description={`${total} NHL teams with their logos and colors collected together. Click any logo to sample a pixel, copy the HEX, RGB, HSL or CMYK values, and visit a team page for the complete set.`}
    />
  )
}
