'use client'

import { useCallback, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import ImageColorWorkbench from './ImageColorWorkbench'
import { getTeamSportConfig, type TeamRecord, type TeamSport } from '@/lib/teamSports'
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
  sport?: TeamSport
}

const PAGE_SIZE = 60

export default function TeamColorExplorer({ title, description, sport = 'football' }: TeamColorExplorerProps) {
  const config = getTeamSportConfig(sport)
  const { teams, media, MediaLabel, itemPlural, searchLabel, browseLabel } = config
  const teamNames = teams.map(team => team.name)
  const itemPluralTitle = itemPlural.charAt(0).toUpperCase() + itemPlural.slice(1)
  const totalColors = teams.reduce((sum, team) => sum + team.colors.length, 0)
  const [selectedId, setSelectedId] = useState(config.featured[0]?.id ?? teams[0]?.id ?? '')
  const [search, setSearch] = useState('')
  const [letter, setLetter] = useState('ALL')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const pickerRef = useRef<HTMLDivElement>(null)
  const { copy, copiedKey } = useCopyValue()

  const selected = teams.find(team => team.id === selectedId) ?? teams[0]
  const normalizedSearch = search.trim().toLowerCase()
  const filtered = teams.filter(team => {
    if (letter !== 'ALL' && letterOf(team.name) !== letter) return false
    if (!normalizedSearch) return true
    return team.name.toLowerCase().includes(normalizedSearch) || team.id === normalizedSearch
  })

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

  const imageUrl = (team: TeamRecord) => config.imageUrl(team)

  return (
    <ToolContent
      title={title}
      description={description}
      howToUse={config.howToUse}
      faq={config.faq}
      relatedTools={config.relatedTools}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <ReferenceHubHero
          eyebrow={`Reference · ${config.eyebrow}`}
          title={title}
          description={description}
          accent="rose"
          stats={[
            { value: teams.length.toLocaleString('en-US'), label: `${itemPluralTitle} indexed` },
            { value: totalColors.toLocaleString('en-US'), label: 'Colors extracted' },
            { value: '100%', label: 'Free & in-browser' },
          ]}
          images={config.featured.slice(0, 6).map(team => ({ src: imageUrl(team), alt: `${team.name} ${media}` }))}
          media="crest"
        />

        <div className="relative z-10 -mt-5 mx-2 sm:mx-6 mb-9 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-xl shadow-slate-900/5 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <SearchField
              className="flex-1"
              value={search}
              onChange={value => { setSearch(value); setVisibleCount(PAGE_SIZE) }}
              placeholder={`Search ${teams.length.toLocaleString('en-US')} ${searchLabel} by name…`}
              ariaLabel={`Search ${searchLabel}`}
            />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap px-1">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length.toLocaleString('en-US')}</span> of {teams.length.toLocaleString('en-US')} {itemPlural}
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
            imageUrl={imageUrl(selected)}
            imageAlt={`${selected.name} ${media}`}
            title={`Pick Colors from the ${selected.name} ${MediaLabel}`}
            description={`Click or drag anywhere on the ${config.mediaLabel.toLowerCase()} to sample the exact pixel color. Every sample updates HEX, RGB and HSL instantly.`}
            colors={selected.colors}
            media="crest"
            cssPrefix={`team-${selected.id}`}
            action={
              <Link
                href={config.teamPath(selected)}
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
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Browse all {browseLabel}</h2>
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
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No {itemPlural} match your filters</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {search.trim() ? `Nothing found for “${search.trim()}”. ` : ''}Try another {config.itemSingular} name or clear the letter filter.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-rose-500 hover:bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Show all {itemPlural}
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
                          src={imageUrl(team)}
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
                      href={config.teamPath(team)}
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
                  Load more {itemPlural}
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
