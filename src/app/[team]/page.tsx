import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamColorPage from '@/components/tools/TeamColorPage'
import { TEAM_SPORT_LIST, getRelatedTeams, type TeamRecord, type TeamSportConfig } from '@/lib/teamSports'
import { buildTeamColorCodes, buildTeamFaq } from '@/lib/teamColors'
import { SITE_URL } from '@/lib/site'

export const dynamicParams = false

const TEAM_ROUTES = new Map<string, { config: TeamSportConfig; team: TeamRecord }>()
for (const config of TEAM_SPORT_LIST) {
  for (const team of config.teams) {
    TEAM_ROUTES.set(team.slug, { config, team })
  }
}

export function generateStaticParams() {
  return [...TEAM_ROUTES.keys()].map(team => ({ team }))
}

interface TeamRouteProps {
  params: Promise<{ team: string }>
}

export async function generateMetadata({ params }: TeamRouteProps): Promise<Metadata> {
  const { team: slug } = await params
  const route = TEAM_ROUTES.get(slug)
  if (!route) return {}
  const { config, team } = route
  const hexList = team.colors.map(c => c.hex).join(', ')
  const pageName = config.pageName(team.name)
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${hexList}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${config.media}, logo color picker, and CSS variables.`
  const metaTitle = `${pageName} — HEX, RGB, HSL | ColorKits`
  const url = `${SITE_URL}/${team.slug}/`
  const lower = team.name.toLowerCase()
  return {
    title,
    description,
    alternates: { canonical: `/${team.slug}/` },
    keywords: [`${lower} colors`, `${lower} color codes`, `${lower} ${config.sportLabel} color codes`, `${lower} hex`, `${lower} rgb`, `${config.sportLabel.toLowerCase()} team colors`, 'team color codes'],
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
  const route = TEAM_ROUTES.get(slug)
  if (!route) notFound()
  const { config, team } = route
  const related = getRelatedTeams(config, team.slug)
  const codes = buildTeamColorCodes(team)
  const faq = buildTeamFaq(team, codes, config.media)
  const pageName = config.pageName(team.name)
  const url = `${SITE_URL}/${team.slug}/`
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${team.colors.map(c => c.hex).join(', ')}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${config.media}, logo color picker, and CSS variables.`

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
      <TeamColorPage team={team} related={related} sport={config.id} />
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
