import type { Metadata } from 'next'
import TeamColorExplorer from '@/components/tools/TeamColorExplorer'
import { COMPANY_LOGOS } from '@/lib/companyData'
import { SITE_URL } from '@/lib/site'

const total = COMPANY_LOGOS.length.toLocaleString('en-US')

export const metadata: Metadata = {
  title: 'Company Logo Colors — Pick Colors from 300 Company Logos',
  description: `Logos and color palettes for ${total} major public companies. Click a logo to sample exact pixels, copy HEX, RGB, HSL or CMYK, and open any company's page for CSS and the full color breakdown.`,
  alternates: { canonical: '/company-logos/' },
  keywords: ['company logo colors', 'company brand colors', 'brand logo colors', 'company color codes', 'company palette', 'Apple colors', 'Microsoft colors', 'NVIDIA colors'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    title: 'Company Logo Colors — Pick Colors from 300 Company Logos | ColorKits',
    description: `Browse colors for ${total} major public companies and pick exact colors from company logos.`,
    url: `${SITE_URL}/company-logos/`,
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Company Logo Colors — Pick Colors from 300 Company Logos | ColorKits',
    description: `Browse colors for ${total} major public companies and pick exact colors from company logos.`,
  },
}

export default function Page() {
  return (
    <TeamColorExplorer
      sport="company"
      title="Company Logo Colors"
      description={`${total} major public companies, with logos and palettes pulled straight from the artwork. Click a logo to sample any pixel, copy the HEX, RGB, HSL or CMYK values, and open a company page when you want the details.`}
    />
  )
}
