import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COMPANY_LOGOS } from '@/lib/companyData'
import { SITE_URL } from '@/lib/site'

const total = COMPANY_LOGOS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Company Logo Colors — Pick Colors from 300 Company Logos',
  description: `Explore colors for ${total} major public companies. Click any company logo to pick exact pixel colors, copy HEX, RGB, HSL and CMYK values, and browse company brand palettes.`,
  alternates: { canonical: '/company-logos/' },
  keywords: ['company logo colors', 'company brand colors', 'brand logo colors', 'company color codes', 'company palette', 'Apple colors', 'Microsoft colors', 'NVIDIA colors'],
  openGraph: {
    title: 'Company Logo Colors — Pick Colors from 300 Company Logos | ColorKits',
    description: `Browse colors for ${total} major public companies and pick exact colors from company logos.`,
    url: `${SITE_URL}/company-logos/`,
  },
  twitter: {
    title: 'Company Logo Colors — Pick Colors from 300 Company Logos | ColorKits',
    description: `Browse colors for ${total} major public companies and pick exact colors from company logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="company"
      title="Company Logo Colors"
      description={`Explore colors for ${total} major public companies. Click any company logo to pick exact pixel colors, copy HEX, RGB and HSL values, and open a dedicated logo color page for every company.`}
    />
  )
}
