import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { WNBA_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = WNBA_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'WNBA Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `All ${total} WNBA teams with logos and color palettes ready to use. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, or open a team page for the details.`,
  alternates: { canonical: '/wnba-team-colors/' },
  keywords: ['wnba team colors', 'wnba color codes', 'wnba logo colors', 'las vegas aces colors', 'indiana fever colors', 'basketball team colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'WNBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} WNBA teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/wnba-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'WNBA Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} WNBA teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="wnba"
      title="WNBA Team Colors"
      description={`${total} WNBA teams, each with a logo and palette already pulled from the artwork. Click one to pick colors, copy the codes, or visit its page for CSS and more.`}
    />
  )
}
