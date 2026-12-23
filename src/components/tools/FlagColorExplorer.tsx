'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import type { ToolContent as ToolContentData } from '@/lib/toolContent'
import { FLAG_COUNTRIES, flagImageUrl, type FlagCountry } from '@/lib/flagData'
import { flagCountryPath } from '@/lib/flagSlugs'
import ImageColorWorkbench from './ImageColorWorkbench'
import {
  AlphabetFilter,
  CheckIcon,
  ReferenceHubHero,
  SearchField,
  letterOf,
  useCopyValue,
} from './ReferenceUi'

interface FlagColorExplorerProps {
  title: string
  description: string
  content: ToolContentData
}

const FEATURED_NAMES = ['Brazil', 'USA', 'Japan', 'France', 'Germany', 'India']

function pickFeatured(names: string[]): FlagCountry[] {
  return names
    .map(name => FLAG_COUNTRIES.find(country => country.name === name))
    .filter((country): country is FlagCountry => Boolean(country))
}

const FEATURED = pickFeatured(FEATURED_NAMES)
const COUNTRY_NAMES = FLAG_COUNTRIES.map(country => country.name)
const TOTAL_COLORS = FLAG_COUNTRIES.reduce((sum, country) => sum + country.colors.length, 0)

export default function FlagColorExplorer({ title, description, content }: FlagColorExplorerProps) {
  const [selectedId, setSelectedId] = useState(FLAG_COUNTRIES[0].id)
  const [search, setSearch] = useState('')
  const [letter, setLetter] = useState('ALL')
  const pickerRef = useRef<HTMLDivElement>(null)
  const { copy, copiedKey } = useCopyValue()

  const selected = useMemo(
    () => FLAG_COUNTRIES.find(country => country.id === selectedId) ?? FLAG_COUNTRIES[0],
    [selectedId]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FLAG_COUNTRIES.filter(country => {
      if (letter !== 'ALL' && letterOf(country.name) !== letter) return false
      if (!q) return true
      return country.name.toLowerCase().includes(q) || country.id.replace(/_/g, ' ').includes(q)
    })
  }, [search, letter])

  const hasFilters = search.trim() !== '' || letter !== 'ALL'

  const selectFlag = useCallback((id: string, scroll = false) => {
    setSelectedId(id)
    if (scroll) pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const clearFilters = useCallback(() => {
    setSearch('')
    setLetter('ALL')
  }, [])

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <ReferenceHubHero
          eyebrow="Reference · Country Flags"
          title={title}
          description={description}
          accent="indigo"
          stats={[
            { value: FLAG_COUNTRIES.length.toLocaleString('en-US'), label: 'Flags indexed' },
            { value: TOTAL_COLORS.toLocaleString('en-US'), label: 'Colors extracted' },
            { value: '100%', label: 'Free & in-browser' },
          ]}
          images={FEATURED.map(country => ({ src: flagImageUrl(country.id), alt: `Flag of ${country.name}` }))}
          media="flag"
        />

        <div className="relative z-10 -mt-5 mx-2 sm:mx-6 mb-9 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-xl shadow-slate-900/5 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <SearchField
              className="flex-1"
              value={search}
              onChange={setSearch}
              placeholder={`Search ${FLAG_COUNTRIES.length} countries and territories…`}
              ariaLabel="Search countries"
            />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap px-1">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length}</span> of {FLAG_COUNTRIES.length} flags
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <AlphabetFilter names={COUNTRY_NAMES} active={letter} onChange={setLetter} />
          </div>
        </div>

        <div ref={pickerRef} className="scroll-mt-24 mb-10">
          <ImageColorWorkbench
            key={selected.id}
            imageUrl={flagImageUrl(selected.id)}
            imageAlt={`Flag of ${selected.name}`}
            title={`Pick Colors from the ${selected.name} Flag`}
            description="Click or drag anywhere on the flag image to sample the exact pixel color. Every sample updates HEX, RGB and HSL instantly."
            colors={selected.colors}
            media="flag"
            cssPrefix={`flag-${selected.id}`}
            action={
              <Link
                href={flagCountryPath(selected.id)}
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-rose-500 dark:hover:bg-rose-500 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                View {selected.name} flag codes →
              </Link>
            }
            hint={`Sampled directly from the ${selected.name} flag artwork. Colors are exact to the source image file shown above.`}
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Browse all country flag colors</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select any flag to load it in the picker above, or open its dedicated flag color codes page.</p>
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
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No flags match your filters</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {search.trim() ? `Nothing found for “${search.trim()}”. ` : ''}Try another country or territory name.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-rose-500 hover:bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Show all flags
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map(country => {
              const isActive = country.id === selectedId
              return (
                <div
                  key={country.id}
                  className={`group relative rounded-2xl border bg-white dark:bg-slate-900 overflow-hidden transition-all flex flex-col ${
                    isActive
                      ? 'border-rose-400 dark:border-rose-500 ring-2 ring-rose-400/25 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-lg hover:-translate-y-0.5'
                  }`}
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/60">
                    <button
                      onClick={() => selectFlag(country.id, true)}
                      className="absolute inset-0 flex items-center justify-center p-3 cursor-pointer"
                      aria-label={`Pick colors from the ${country.name} flag`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={flagImageUrl(country.id)}
                        alt={`Flag of ${country.name}`}
                        loading="lazy"
                        decoding="async"
                        width={300}
                        height={200}
                        className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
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
                    <button onClick={() => selectFlag(country.id, true)} className="block w-full text-left cursor-pointer">
                      <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-rose-500 transition-colors">
                        {country.name}
                      </span>
                    </button>
                    <div className="mt-2 flex items-center gap-1.5">
                      {country.colors.slice(0, 5).map(color => (
                        <button
                          key={color.hex}
                          onClick={() => copy(color.hex, `${color.name} ${color.hex}`)}
                          title={`Copy ${color.name} ${color.hex}`}
                          aria-label={`Copy ${color.name} ${color.hex}`}
                          className="h-4 w-4 rounded-full ring-1 ring-black/10 dark:ring-white/20 transition-transform hover:scale-125 cursor-pointer"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                      {country.colors.length > 5 && (
                        <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">+{country.colors.length - 5}</span>
                      )}
                      {copiedKey === `${country.colors[0]?.name} ${country.colors[0]?.hex}` && (
                        <CheckIcon className="w-3 h-3 text-emerald-500" />
                      )}
                    </div>
                  </div>
                  <Link
                    href={flagCountryPath(country.id)}
                    prefetch={false}
                    className="mt-auto flex items-center justify-between border-t border-slate-100 dark:border-slate-800 px-3 py-2 text-[11px] font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    Flag codes <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </ToolContent>
  )
}
