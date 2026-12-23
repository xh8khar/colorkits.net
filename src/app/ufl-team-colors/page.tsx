import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { UFL_TEAMS } from '@/lib/leagueTeamData'
import { SITE_URL } from '@/lib/site'

const total = UFL_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'UFL Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `All ${total} UFL teams with logos and color palettes ready to use. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, and open a team page for CSS and more.`,
  alternates: { canonical: '/ufl-team-colors/' },
  keywords: ['ufl team colors', 'ufl color codes', 'united football league colors', 'ufl logo colors', 'birmingham stallions colors', 'spring football team colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'UFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} UFL teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/ufl-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'UFL Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} UFL teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="ufl"
      title="UFL Team Colors"
      description={`All ${total} United Football League teams, with logos and colors ready to pick from. Click a logo to sample any pixel, copy the values you need, or open a team page for the details.`}
    />
  )
}
