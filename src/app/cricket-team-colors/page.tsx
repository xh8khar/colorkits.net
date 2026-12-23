import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { CRICKET_TEAMS } from '@/lib/cricketData'
import { SITE_URL } from '@/lib/site'

const total = CRICKET_TEAMS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Cricket Team Colors — Pick Colors from Team Logos & Jerseys',
  description: `From international sides to franchise leagues, here are ${total} cricket team logos with their colors already worked out. Tap a logo to pick pixels, copy HEX, RGB, HSL or CMYK, and dig into each team's own page.`,
  alternates: { canonical: '/cricket-team-colors/' },
  keywords: ['cricket team colors', 'cricket logo colors', 'cricket team color codes', 'international cricket colors', 'IPL team colors', 'cricket palette'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Cricket Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} cricket teams and pick exact colors from team logos.`,
    url: `${SITE_URL}/cricket-team-colors/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Cricket Team Colors — Pick Colors from Team Logos | ColorKits',
    description: `Browse colors for ${total} cricket teams and pick exact colors from team logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="cricket"
      title="Cricket Team Colors"
      description={`${total} international and domestic cricket teams, each with a logo and palette ready to go. Click a logo to sample any pixel, copy the values you need, or open that team's page for the full set of codes.`}
    />
  )
}
