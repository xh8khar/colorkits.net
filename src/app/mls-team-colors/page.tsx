import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { MLS_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = MLS_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'MLS Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `Every Major League Soccer club — ${total} MLS teams — with logos and colors you can sample right here. Click a logo to copy HEX, RGB, HSL or CMYK, or open a club page for more.`,
  alternates: { canonical: '/mls-team-colors/' },
  keywords: ['mls team colors', 'mls color codes', 'soccer team colors', 'major league soccer colors', 'inter miami colors', 'mls logo colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'MLS Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} MLS teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/mls-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'MLS Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} MLS teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="mls"
      title="MLS Team Colors"
      description={`${total} MLS clubs with their logos and palettes in one place. Tap a logo to pick any pixel, copy the values you need, and open a club page for the full set of codes.`}
    />
  )
}
