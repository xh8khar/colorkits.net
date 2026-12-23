import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamColorPage from '@/components/tools/TeamColorPage'
import { FOOTBALL_TEAMS } from '@/lib/teamData'
import { getFootballTeamBySlug, getRelatedTeams } from '@/lib/teamSlugs'
import { buildTeamColorCodes, buildTeamFaq } from '@/lib/teamColors'
import { SITE_URL } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return FOOTBALL_TEAMS.map(t => ({ team: t.slug }))
}

interface TeamRouteProps {
  params: Promise<{ team: string }>
}

export async function generateMetadata({ params }: TeamRouteProps): Promise<Metadata> {
  const { team: slug } = await params
  const team = getFootballTeamBySlug(slug)
  if (!team) return {}
  const hexList = team.colors.map(c => c.hex).join(', ')
  const title = `${team.name} Color Codes — HEX, RGB, HSL, CMYK`
  const description = `${team.name} color codes: ${hexList}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} crest, logo color picker, and CSS variables.`
  const metaTitle = `${team.name} Color Codes — HEX, RGB, HSL | ColorKits`
  const url = `${SITE_URL}/${team.slug}/`
  const lower = team.name.toLowerCase()
  return {
    title,
    description,
    alternates: { canonical: `/${team.slug}/` },
    keywords: [`${lower} colors`, `${lower} color codes`, `${lower} hex`, `${lower} rgb`, 'football team colors', 'team color codes'],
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

export default async function Page({ params }: TeamRouteProps) {
  const { team: slug } = await params
  const team = getFootballTeamBySlug(slug)
  if (!team) notFound()

  const related = getRelatedTeams(team.slug)
  const codes = buildTeamColorCodes(team)
  const faq = buildTeamFaq(team, codes)
  const url = `${SITE_URL}/${team.slug}/`
  const title = `${team.name} Color Codes — HEX, RGB, HSL, CMYK`
  const description = `${team.name} color codes: ${team.colors.map(c => c.hex).join(', ')}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} crest, logo color picker, and CSS variables.`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      about: { '@type': 'SportsTeam', name: team.name },
      isPartOf: { '@type': 'WebSite', name: 'ColorKits', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Football Team Colors', item: `${SITE_URL}/football-team-colors/` },
        { '@type': 'ListItem', position: 3, name: `${team.name} Color Codes`, item: url },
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
      <TeamColorPage team={team} related={related} />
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
