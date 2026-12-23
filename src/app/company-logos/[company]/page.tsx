import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamColorPage from '@/components/tools/TeamColorPage'
import { COMPANY_LOGOS } from '@/lib/companyData'
import { getTeamSportConfig, getTeamBySlug, getRelatedTeams, type TeamRecord } from '@/lib/teamSports'
import { buildTeamColorCodes, buildTeamFaq } from '@/lib/teamColors'
import { SITE_URL } from '@/lib/site'

export const dynamicParams = false

const config = getTeamSportConfig('company')

export function generateStaticParams() {
  return COMPANY_LOGOS.map(company => ({ company: company.slug }))
}

interface CompanyRouteProps {
  params: Promise<{ company: string }>
}

export async function generateMetadata({ params }: CompanyRouteProps): Promise<Metadata> {
  const { company: slug } = await params
  const team = getTeamBySlug(config, slug)
  if (!team) return {}
  const hexList = team.colors.map(c => c.hex).join(', ')
  const pageName = config.pageName(team.name)
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${hexList}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} logo, logo color picker, and CSS variables.`
  const metaTitle = `${pageName} — HEX, RGB, HSL | ColorKits`
  const url = `${SITE_URL}/company-logos/${team.slug}/`
  const lower = team.name.toLowerCase()
  return {
    title,
    description,
    alternates: { canonical: `/company-logos/${team.slug}/` },
    keywords: [`${lower} colors`, `${lower} color codes`, `${lower} logo colors`, `${lower} brand colors`, `${lower} hex`, `${lower} rgb`, 'company logo colors', 'company brand colors'],
    openGraph: {
      title: metaTitle,
      description,
      url,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description,
    },
  }
}

export default async function Page({ params }: CompanyRouteProps) {
  const { company: slug } = await params
  const team = getTeamBySlug(config, slug)
  if (!team) notFound()
  const related: TeamRecord[] = getRelatedTeams(config, team.slug)
  const codes = buildTeamColorCodes(team)
  const faq = buildTeamFaq(team, codes, config.media)
  const pageName = config.pageName(team.name)
  const url = `${SITE_URL}/company-logos/${team.slug}/`
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${team.colors.map(c => c.hex).join(', ')}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} logo, logo color picker, and CSS variables.`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      about: { '@type': 'Organization', name: team.name },
      isPartOf: { '@type': 'WebSite', name: 'ColorKits', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: config.hubLabel, item: `${SITE_URL}${config.hubPath}` },
        { '@type': 'ListItem', position: 3, name: pageName, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]

  return (
    <>
      <TeamColorPage team={team} related={related} sport="company" />
      {jsonLd.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  )
}
