'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import { teamImageUrl } from '@/lib/teamData'
import { NATIONAL_TEAMS, type NationalTeam, type NationalTeamTier } from '@/lib/nationalTeamData'
import ImageColorWorkbench from './ImageColorWorkbench'
import {
  CheckIcon,
  ReferenceHubHero,
  SearchField,
  useCopyValue,
} from './ReferenceUi'

interface NationalTeamExplorerProps {
  title: string
  description: string
}

const PAGE_SIZE = 60

const FEATURED_NAMES = ['Argentina', 'Brazil', 'France', 'England', 'Germany', 'Spain', 'Italy', 'USA']

function pickFeatured(names: string[]): NationalTeam[] {
  return names
    .map(name => NATIONAL_TEAMS.find(team => team.name === name))
    .filter((team): team is NationalTeam => Boolean(team))
}

const FEATURED = pickFeatured(FEATURED_NAMES)

const HOW_TO_USE = [
  'Search for a national team by country name, or use the Senior, Women’s and Youth filters to narrow the list.',
  'Click any national team logo to load it in the picker, then click or drag on the crest to sample an exact pixel color.',
  'Copy HEX, RGB or HSL values from the sampled color panel, or click any palette color to copy that team’s hex code.',
  'Open a team’s dedicated color codes page for full HEX, RGB, HSL, HSV, CMYK values, CSS variables and shareable snippets.',
]

const FAQ = [
  {
    q: 'How many national football teams are on this page?',
    a: `This page includes logos and extracted color palettes for ${NATIONAL_TEAMS.length} national teams across countries worldwide, including senior teams, women’s teams and youth sides. Each one links to its own color codes page.`,
  },
  {
    q: 'Which countries are included in the FIFA team colors list?',
    a: 'The list covers senior national teams from over 170 countries and territories, plus women’s and U17/U19/U20/U21 national teams where crest artwork is available. Use the search box or tier filters to find a specific country.',
  },
  {
    q: 'How are the national team colors extracted?',
    a: 'Each palette is sampled directly from the team logo image. The most dominant opaque colors are grouped and listed with their HEX and RGB values, so the colors match the crest artwork shown here.',
  },
  {
    q: 'Can I pick a color from a national team logo that is not in the palette?',
    a: 'Yes. Click or drag anywhere on the team crest in the picker above to sample any pixel color and copy it as HEX, RGB or HSL, including badge details and outlines.',
  },
]

const RELATED = [
  { name: 'All Football Team Colors', href: '/football-team-colors/', description: 'Browse colors and crests for 4,200+ football clubs and national teams' },
  { name: 'Country Flag Colors', href: '/country-flag-colors/', description: 'Pick colors from flags of 200+ countries and territories' },
  { name: 'Premier League Colors', href: '/premier-league-colors/', description: 'English Premier League club color schemes' },
  { name: 'NBA Team Colors', href: '/nba-team-colors/', description: 'Official NBA team color palettes' },
  { name: 'Image Color Picker', href: '/image-color-picker/', description: 'Upload any image and pick colors from its pixels' },
  { name: 'Color Picker', href: '/color-picker/', description: 'Pick and fine-tune colors with a visual picker' },
]

const TIER_FILTERS: { id: 'all' | NationalTeamTier; label: string }[] = [
  { id: 'all', label: 'All Teams' },
  { id: 'senior', label: 'Senior' },
  { id: 'women', label: 'Women’s' },
  { id: 'youth', label: 'Youth' },
]

const TIER_BADGE: Record<NationalTeamTier, string> = {
  senior: 'bg-emerald-500/90',
  women: 'bg-rose-500/90',
  youth: 'bg-amber-500/90',
}

const TIER_LABEL: Record<NationalTeamTier, string> = {
  senior: 'Senior',
  women: 'Women’s',
  youth: 'Youth',
}

export default function NationalTeamExplorer({ title, description }: NationalTeamExplorerProps) {
  const [selectedId, setSelectedId] = useState('8256')
  const [search, setSearch] = useState('')
  const [tier, setTier] = useState<'all' | NationalTeamTier>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const pickerRef = useRef<HTMLDivElement>(null)
  const { copy, copiedKey } = useCopyValue()

  const selected = useMemo(
    () => NATIONAL_TEAMS.find(team => team.id === selectedId) ?? NATIONAL_TEAMS[0],
    [selectedId]
  )

  const tierCounts = useMemo(() => ({
    all: NATIONAL_TEAMS.length,
    senior: NATIONAL_TEAMS.filter(team => team.tier === 'senior').length,
    women: NATIONAL_TEAMS.filter(team => team.tier === 'women').length,
    youth: NATIONAL_TEAMS.filter(team => team.tier === 'youth').length,
  }), [])

  const filtered = useMemo(() => {
    const list = tier === 'all' ? NATIONAL_TEAMS : NATIONAL_TEAMS.filter(team => team.tier === tier)
    const q = search.trim().toLowerCase()
    if (!q) return list
    return list.filter(team => team.name.toLowerCase().includes(q) || team.id === q)
  }, [search, tier])

  const visible = filtered.slice(0, visibleCount)
  const hasFilters = search.trim() !== '' || tier !== 'all'

  const selectTeam = useCallback((id: string, scroll = false) => {
    setSelectedId(id)
    if (scroll) pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const clearFilters = useCallback(() => {
    setSearch('')
    setTier('all')
    setVisibleCount(PAGE_SIZE)
  }, [])

  return (
    <ToolContent title={title} description={description} howToUse={HOW_TO_USE} faq={FAQ} relatedTools={RELATED}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <ReferenceHubHero
          eyebrow="Reference · National Teams"
          title={title}
          description={description}
          accent="emerald"
          stats={[
            { value: tierCounts.all.toLocaleString('en-US'), label: 'National teams' },
            { value: tierCounts.senior.toLocaleString('en-US'), label: 'Senior squads' },
            { value: tierCounts.women.toLocaleString('en-US'), label: 'Women’s teams' },
            { value: tierCounts.youth.toLocaleString('en-US'), label: 'Youth sides' },
          ]}
          images={FEATURED.slice(0, 6).map(team => ({ src: teamImageUrl(team.id), alt: `${team.name} logo` }))}
          media="crest"
        />

        <div className="relative z-10 -mt-5 mx-2 sm:mx-6 mb-9 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-xl shadow-slate-900/5 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <SearchField
              className="flex-1"
              value={search}
              onChange={value => { setSearch(value); setVisibleCount(PAGE_SIZE) }}
              placeholder={`Search ${NATIONAL_TEAMS.length} national teams by country…`}
              ariaLabel="Search national teams"
            />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap px-1">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length.toLocaleString('en-US')}</span> of {tierCounts[tier].toLocaleString('en-US')} teams
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-1.5">
            {TIER_FILTERS.map(filter => {
              const active = tier === filter.id
              return (
                <button
                  key={filter.id}
                  onClick={() => { setTier(filter.id); setVisibleCount(PAGE_SIZE) }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-rose-500 bg-rose-500 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
                  }`}
                >
                  {filter.label}
                  <span className={`text-[9px] font-medium tabular-nums ${active ? 'text-rose-100' : 'text-slate-400 dark:text-slate-500'}`}>
                    {tierCounts[filter.id].toLocaleString('en-US')}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div ref={pickerRef} className="scroll-mt-24 mb-10">
          <ImageColorWorkbench
            key={selected.id}
            imageUrl={teamImageUrl(selected.id)}
            imageAlt={`${selected.name} national team logo`}
            title={`Pick Colors from the ${selected.name} Logo`}
            description="Click or drag anywhere on the national team crest to sample the exact pixel color. Every sample updates HEX, RGB and HSL instantly."
            colors={selected.colors}
            media="crest"
            cssPrefix={`team-${selected.id}`}
            action={
              <Link
                href={`/${selected.slug}/`}
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-rose-500 dark:hover:bg-rose-500 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                View {selected.name} color codes →
              </Link>
            }
            hint={`Sampled directly from the ${selected.name} national team logo. Open the dedicated page for HSV, CMYK, CSS variables and shareable snippets.`}
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Browse national team colors</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select any crest to load it in the picker above, or open its dedicated color codes page.</p>
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-16 px-6 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No national teams match your filters</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {search.trim() ? `Nothing found for “${search.trim()}”. ` : ''}Try a country name or switch the team tier.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-rose-500 hover:bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Show all teams
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {visible.map(team => {
                const isActive = team.id === selectedId
                return (
                  <div
                    key={team.id}
                    className={`group relative rounded-2xl border bg-white dark:bg-slate-900 overflow-hidden transition-all flex flex-col ${
                      isActive
                        ? 'border-rose-400 dark:border-rose-500 ring-2 ring-rose-400/25 shadow-md'
                        : 'border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-lg hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/60">
                      <button
                        onClick={() => selectTeam(team.id, true)}
                        className="absolute inset-0 flex items-center justify-center p-4 cursor-pointer"
                        aria-label={`Pick colors from the ${team.name} logo`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={teamImageUrl(team.id)}
                          alt={`${team.name} logo`}
                          loading="lazy"
                          decoding="async"
                          width={192}
                          height={192}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-2 right-2 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all rounded-full bg-slate-900/85 backdrop-blur px-2.5 py-1 text-[10px] font-semibold text-white">
                          Pick colors
                        </span>
                      </button>
                      {isActive && (
                        <span className="pointer-events-none absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-rose-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                          Selected
                        </span>
                      )}
                      {team.tier !== 'senior' && (
                        <span className={`pointer-events-none absolute top-2 right-2 z-10 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm ${TIER_BADGE[team.tier]}`}>
                          {TIER_LABEL[team.tier]}
                        </span>
                      )}
                    </div>
                    <div className="px-3 pt-2.5 pb-2">
                      <button onClick={() => selectTeam(team.id, true)} className="block w-full text-left cursor-pointer">
                        <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-rose-500 transition-colors">
                          {team.name}
                        </span>
                      </button>
                      <div className="mt-2 flex items-center gap-1.5">
                        {team.colors.slice(0, 5).map(color => (
                          <button
                            key={color.hex}
                            onClick={() => copy(color.hex, `${color.name} ${color.hex}`)}
                            title={`Copy ${color.name} ${color.hex}`}
                            aria-label={`Copy ${color.name} ${color.hex}`}
                            className="h-4 w-4 rounded-full ring-1 ring-black/10 dark:ring-white/20 transition-transform hover:scale-125 cursor-pointer"
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                        {team.colors.length > 5 && (
                          <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">+{team.colors.length - 5}</span>
                        )}
                        {copiedKey === `${team.colors[0]?.name} ${team.colors[0]?.hex}` && (
                          <CheckIcon className="w-3 h-3 text-emerald-500" />
                        )}
                      </div>
                    </div>
                    <Link
                      href={`/${team.slug}/`}
                      prefetch={false}
                      className="mt-auto flex items-center justify-between border-t border-slate-100 dark:border-slate-800 px-3 py-2 text-[11px] font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                    >
                      Color codes <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )
              })}
            </div>

            {visibleCount < filtered.length && (
              <div className="text-center mt-7">
                <button
                  onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-900 hover:bg-rose-500 dark:hover:bg-rose-500 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Load more teams
                  <span className="rounded-full bg-white/15 dark:bg-slate-900/10 px-2 py-0.5 text-[11px] font-bold tabular-nums">
                    {(filtered.length - visibleCount).toLocaleString('en-US')} left
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </ToolContent>
  )
}
