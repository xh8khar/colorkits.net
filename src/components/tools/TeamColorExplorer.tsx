'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import { FOOTBALL_TEAMS, teamImageUrl } from '@/lib/teamData'
import { CRICKET_TEAMS, cricketImageUrl } from '@/lib/cricketData'
import ImageColorWorkbench from './ImageColorWorkbench'
import {
  AlphabetFilter,
  CheckIcon,
  ReferenceHubHero,
  SearchField,
  letterOf,
  useCopyValue,
} from './ReferenceUi'

interface TeamColorExplorerProps {
  title: string
  description: string
  sport?: 'football' | 'cricket'
}

const PAGE_SIZE = 60

const FOOTBALL_FEATURED_NAMES = ['Arsenal', 'Real Madrid', 'Barcelona', 'Manchester United', 'Bayern München', 'Liverpool', 'Chelsea', 'Juventus']
const CRICKET_FEATURED_NAMES = ['India', 'Australia', 'England', 'Pakistan', 'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers Bangalore', 'Australia Women']

function pickFeatured<T extends { name: string }>(teams: T[], names: string[]): T[] {
  return names
    .map(name => teams.find(team => team.name === name))
    .filter((team): team is T => Boolean(team))
}

const FOOTBALL_FEATURED = pickFeatured(FOOTBALL_TEAMS, FOOTBALL_FEATURED_NAMES)
const CRICKET_FEATURED = pickFeatured(CRICKET_TEAMS, CRICKET_FEATURED_NAMES)
const FOOTBALL_TEAM_NAMES = FOOTBALL_TEAMS.map(team => team.name)
const CRICKET_TEAM_NAMES = CRICKET_TEAMS.map(team => team.name)
const FOOTBALL_TOTAL_COLORS = FOOTBALL_TEAMS.reduce((sum, team) => sum + team.colors.length, 0)
const CRICKET_TOTAL_COLORS = CRICKET_TEAMS.reduce((sum, team) => sum + team.colors.length, 0)

const HOW_TO_USE = [
  'Search for your football club by name, filter by first letter, or click any team crest to load it in the picker.',
  'Click or drag anywhere on the crest image to sample an exact pixel color — HEX, RGB and HSL update instantly.',
  'Copy any value from the sampled color panel, copy the CSS variable, or click any palette card to copy its HEX code.',
  'Open the team’s dedicated color codes page for RGB, HSL, HSV, CMYK values, CSS variables and ready-to-copy snippets.',
]

const CRICKET_HOW_TO_USE = [
  'Search for your cricket team by name, filter by first letter, or click any team logo to load it in the picker.',
  'Click or drag anywhere on the logo image to sample an exact pixel color — HEX, RGB and HSL update instantly.',
  'Copy any value from the sampled color panel, copy the CSS variable, or click any palette card to copy its HEX code.',
  'Open the team’s dedicated color codes page for RGB, HSL, HSV, CMYK values, CSS variables and ready-to-copy snippets.',
]

const FAQ = [
  {
    q: 'How many football teams are in this color database?',
    a: `This page includes crests and extracted color palettes for ${FOOTBALL_TEAMS.length.toLocaleString('en-US')} football clubs, national teams and youth sides, with a dedicated color codes page for each one.`,
  },
  {
    q: 'How are the football team colors extracted?',
    a: 'Each palette is sampled directly from the team crest image. The most dominant opaque colors are grouped and listed with their HEX and RGB values, so the colors match the artwork.',
  },
  {
    q: 'Can I pick a color from a team logo that is not listed in the palette?',
    a: 'Yes. Click or drag on the crest image in the picker above. Any pixel color can be sampled and copied as HEX, RGB or HSL, including badge details and outlines.',
  },
  {
    q: 'Are these official club brand colors?',
    a: 'The colors are extracted from the crest images shown on this page. Clubs sometimes use slightly different official brand guidelines, so use these as a practical reference for fan projects, design and CSS.',
  },
]

const CRICKET_FAQ = [
  {
    q: 'How many cricket teams are in this color database?',
    a: `This page includes logos and extracted color palettes for ${CRICKET_TEAMS.length.toLocaleString('en-US')} international and domestic cricket teams, with a dedicated color codes page for each one.`,
  },
  {
    q: 'How are the cricket team colors extracted?',
    a: 'Each palette is sampled directly from the team logo image. The most dominant opaque colors are grouped and listed with their HEX and RGB values, so the colors match the artwork.',
  },
  {
    q: 'Can I pick a color from a team logo that is not listed in the palette?',
    a: 'Yes. Click or drag on the team logo in the picker above. Any pixel color can be sampled and copied as HEX, RGB or HSL, including badge details and outlines.',
  },
  {
    q: 'Are these official cricket team brand colors?',
    a: 'The colors are extracted from the team logos shown on this page. Teams and boards sometimes use slightly different official brand guidelines, so use these as a practical reference for fan projects, design and CSS.',
  },
]

const RELATED = [
  { name: 'Country Flag Colors', href: '/country-flag-colors/', description: 'Pick colors from flags of 200+ countries and territories' },
  { name: 'FIFA Team Colors', href: '/fifa-team-colors/', description: 'National football team colors from around the world' },
  { name: 'Premier League Colors', href: '/premier-league-colors/', description: 'English Premier League club color schemes' },
  { name: 'NBA Team Colors', href: '/nba-team-colors/', description: 'Official NBA team color palettes' },
  { name: 'Image Color Picker', href: '/image-color-picker/', description: 'Upload any image and pick colors from its pixels' },
  { name: 'Color Picker', href: '/color-picker/', description: 'Pick and fine-tune colors with a visual picker' },
]

const CRICKET_RELATED = [
  { name: 'All Football Team Colors', href: '/football-team-colors/', description: 'Browse colors and crests for 4,200+ football clubs and national teams' },
  { name: 'Country Flag Colors', href: '/country-flag-colors/', description: 'Pick colors from flags of 200+ countries and territories' },
  { name: 'FIFA Team Colors', href: '/fifa-team-colors/', description: 'National football team colors from around the world' },
  { name: 'Image Color Picker', href: '/image-color-picker/', description: 'Upload any image and pick colors from its pixels' },
  { name: 'Color Picker', href: '/color-picker/', description: 'Pick and fine-tune colors with a visual picker' },
]

export default function TeamColorExplorer({ title, description, sport = 'football' }: TeamColorExplorerProps) {
  const isCricket = sport === 'cricket'
  const teams = isCricket ? CRICKET_TEAMS : FOOTBALL_TEAMS
  const featured = isCricket ? CRICKET_FEATURED : FOOTBALL_FEATURED
  const teamNames = isCricket ? CRICKET_TEAM_NAMES : FOOTBALL_TEAM_NAMES
  const totalColors = isCricket ? CRICKET_TOTAL_COLORS : FOOTBALL_TOTAL_COLORS
  const sportLabel = isCricket ? 'cricket' : 'football'
  const media = isCricket ? 'logo' : 'crest'
  const MediaLabel = isCricket ? 'Logo' : 'Crest'
  const imageUrl = (id: string) => (isCricket ? cricketImageUrl(id) : teamImageUrl(id))
  const [selectedId, setSelectedId] = useState(isCricket ? 'india' : '8633')
  const [search, setSearch] = useState('')
  const [letter, setLetter] = useState('ALL')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const pickerRef = useRef<HTMLDivElement>(null)
  const { copy, copiedKey } = useCopyValue()

  const selected = useMemo(
    () => teams.find(team => team.id === selectedId) ?? teams[0],
    [selectedId, teams]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return teams.filter(team => {
      if (letter !== 'ALL' && letterOf(team.name) !== letter) return false
      if (!q) return true
      return team.name.toLowerCase().includes(q) || team.id === q
    })
  }, [search, letter, teams])

  const visible = filtered.slice(0, visibleCount)
  const hasFilters = search.trim() !== '' || letter !== 'ALL'

  const selectTeam = useCallback((id: string, scroll = false) => {
    setSelectedId(id)
    if (scroll) pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const clearFilters = useCallback(() => {
    setSearch('')
    setLetter('ALL')
    setVisibleCount(PAGE_SIZE)
  }, [])

  return (
    <ToolContent
      title={title}
      description={description}
      howToUse={isCricket ? CRICKET_HOW_TO_USE : HOW_TO_USE}
      faq={isCricket ? CRICKET_FAQ : FAQ}
      relatedTools={isCricket ? CRICKET_RELATED : RELATED}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <ReferenceHubHero
          eyebrow={`Reference · ${isCricket ? 'Cricket Teams' : 'Football Teams'}`}
          title={title}
          description={description}
          accent="rose"
          stats={[
            { value: teams.length.toLocaleString('en-US'), label: 'Teams indexed' },
            { value: totalColors.toLocaleString('en-US'), label: 'Colors extracted' },
            { value: '100%', label: 'Free & in-browser' },
          ]}
          images={featured.slice(0, 6).map(team => ({ src: imageUrl(team.id), alt: `${team.name} ${media}` }))}
          media="crest"
        />

        <div className="relative z-10 -mt-5 mx-2 sm:mx-6 mb-9 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-xl shadow-slate-900/5 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <SearchField
              className="flex-1"
              value={search}
              onChange={value => { setSearch(value); setVisibleCount(PAGE_SIZE) }}
              placeholder={`Search ${teams.length.toLocaleString('en-US')} ${sportLabel} teams by name…`}
              ariaLabel={`Search ${sportLabel} teams`}
            />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap px-1">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length.toLocaleString('en-US')}</span> of {teams.length.toLocaleString('en-US')} teams
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <AlphabetFilter
              names={teamNames}
              active={letter}
              onChange={key => { setLetter(key); setVisibleCount(PAGE_SIZE) }}
            />
          </div>
        </div>

        <div ref={pickerRef} className="scroll-mt-24 mb-10">
          <ImageColorWorkbench
            key={selected.id}
            imageUrl={imageUrl(selected.id)}
            imageAlt={`${selected.name} ${media}`}
            title={`Pick Colors from the ${selected.name} ${MediaLabel}`}
            description={`Click or drag anywhere on the team ${media} to sample the exact pixel color. Every sample updates HEX, RGB and HSL instantly.`}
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
            hint={`Sampled directly from the ${selected.name} ${media}. Open the dedicated page for HSV, CMYK, CSS variables and shareable snippets.`}
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Browse all {sportLabel} team colors</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select any {media} to load it in the picker above, or open its dedicated color codes page.</p>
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
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No teams match your filters</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {search.trim() ? `Nothing found for “${search.trim()}”. ` : ''}Try another club name or clear the letter filter.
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
                        aria-label={`Pick colors from the ${team.name} ${media}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl(team.id)}
                          alt={`${team.name} ${media}`}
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
