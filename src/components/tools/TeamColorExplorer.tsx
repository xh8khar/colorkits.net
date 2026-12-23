'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import { FOOTBALL_TEAMS, teamImageUrl } from '@/lib/teamData'
import { rgbToHexValues, rgbToHslValues } from '@/lib/converters'
import { useToast } from '@/components/ui/Toast'

interface TeamColorExplorerProps {
  title: string
  description: string
}

interface PickedColor {
  r: number
  g: number
  b: number
  hex: string
}

const PAGE_SIZE = 60

const HOW_TO_USE = [
  'Search for your football club by name in the search box, or click any team crest to load it in the picker.',
  'Click or drag anywhere on the crest image to sample an exact pixel color — HEX, RGB and HSL update instantly.',
  'Copy any value from the picked color panel, or click the palette chips to copy the team color HEX codes.',
  'Open the team’s dedicated color codes page to get RGB, HSL, HSV, CMYK values, CSS variables and ready-to-copy snippets.',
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

const RELATED = [
  { name: 'Country Flag Colors', href: '/country-flag-colors/', description: 'Pick colors from flags of 200+ countries and territories' },
  { name: 'Premier League Colors', href: '/premier-league-colors/', description: 'English Premier League club color schemes' },
  { name: 'FIFA Team Colors', href: '/fifa-team-colors/', description: 'National football team colors from around the world' },
  { name: 'Image Color Picker', href: '/image-color-picker/', description: 'Upload any image and pick colors from its pixels' },
  { name: 'Brand Colors Database', href: '/brand-colors-database/', description: 'Official brand color codes from top companies' },
  { name: 'Color Picker', href: '/color-picker/', description: 'Pick and fine-tune colors with a visual picker' },
]

export default function TeamColorExplorer({ title, description }: TeamColorExplorerProps) {
  const [selectedId, setSelectedId] = useState('8633')
  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [picked, setPicked] = useState<PickedColor | null>(null)
  const [imageError, setImageError] = useState(false)
  const [imageReady, setImageReady] = useState(false)
  const [copiedValue, setCopiedValue] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pickerRef = useRef<HTMLDivElement>(null)
  const { addToast } = useToast()

  const selected = useMemo(
    () => FOOTBALL_TEAMS.find(t => t.id === selectedId) ?? FOOTBALL_TEAMS[0],
    [selectedId]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return FOOTBALL_TEAMS
    return FOOTBALL_TEAMS.filter(t => t.name.toLowerCase().includes(q) || t.id === q)
  }, [search])

  const visible = filtered.slice(0, visibleCount)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      const maxDim = 192
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight))
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      setImageReady(true)
    }
    img.onerror = () => {
      if (!cancelled) setImageError(true)
    }
    img.src = teamImageUrl(selectedId)
    return () => { cancelled = true }
  }, [selectedId])

  const pickAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas || !imageReady) return
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const x = Math.floor(((clientX - rect.left) / rect.width) * canvas.width)
    const y = Math.floor(((clientY - rect.top) / rect.height) * canvas.height)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx || x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return
    try {
      const [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data
      if (a < 10) return
      setPicked({ r, g, b, hex: rgbToHexValues(r, g, b) })
    } catch {
      addToast('Could not read the pixel color', 'error')
    }
  }, [imageReady, addToast])

  const handleCopy = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedValue(value)
      addToast(`Copied ${value}`, 'success')
      setTimeout(() => setCopiedValue(''), 1500)
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])

  const selectTeam = useCallback((id: string, scroll = false) => {
    setSelectedId(id)
    setPicked(null)
    setImageError(false)
    setImageReady(false)
    if (scroll) pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const rgbValue = picked ? `rgb(${picked.r}, ${picked.g}, ${picked.b})` : ''
  const hslValue = picked
    ? (() => {
        const [h, s, l] = rgbToHslValues(picked.r, picked.g, picked.b)
        return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
      })()
    : ''

  return (
    <ToolContent
      title={title}
      description={description}
      howToUse={HOW_TO_USE}
      faq={FAQ}
      relatedTools={RELATED}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl">{description}</p>
        </div>

        {/* Interactive team picker */}
        <div
          ref={pickerRef}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 mb-10"
        >
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Pick Colors from {selected.name}&apos;s Crest
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Click or drag anywhere on the logo image to sample the exact color.
                </p>
              </div>
              <Link
                href={`/${selected.slug}/`}
                prefetch={false}
                className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap"
              >
                {`View ${selected.name} color codes →`}
              </Link>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              {imageError ? (
                <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Could not load the team logo.
                  <a
                    href={teamImageUrl(selectedId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-1 text-rose-500 hover:underline"
                  >
                    Open image in a new tab
                  </a>
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  onPointerDown={e => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    pickAt(e.clientX, e.clientY)
                  }}
                  onPointerMove={e => {
                    if (e.buttons === 1) pickAt(e.clientX, e.clientY)
                  }}
                  aria-label={`${selected.name} crest image. Click to pick a color.`}
                  width={192}
                  height={192}
                  className={`w-[192px] h-[192px] max-w-full block touch-none ${imageReady ? 'cursor-crosshair' : 'opacity-0'}`}
                />
              )}
              {!imageReady && !imageError && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-slate-400 dark:text-slate-500 animate-pulse">Loading team logo…</span>
                </div>
              )}
            </div>

            {selected.colors.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {selected.name} Team Palette
                  </span>
                  <button
                    onClick={() => handleCopy(selected.colors.map(c => c.hex).join(', '))}
                    className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400"
                  >
                    Copy all colors
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.colors.map(color => (
                    <button
                      key={color.hex}
                      onClick={() => handleCopy(color.hex)}
                      title={`${color.name} — click to copy ${color.hex}`}
                      className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-1.5 pr-2.5 py-1.5 hover:border-rose-300 dark:hover:border-rose-600 transition-colors"
                    >
                      <span
                        className="w-5 h-5 rounded-md border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-left leading-tight">
                        <span className="block text-[11px] font-mono text-slate-700 dark:text-slate-200">{color.hex}</span>
                        <span className="block text-[10px] text-slate-400 dark:text-slate-500">{color.name}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Picked color panel */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex-1 flex">
              <div
                className="w-full min-h-[180px] flex items-end justify-between p-3 transition-colors"
                style={{ backgroundColor: picked ? picked.hex : '#f1f5f9' }}
              >
                {picked ? (
                  <span className="font-mono text-sm font-semibold text-white mix-blend-difference">
                    {picked.hex}
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    Picked color appears here
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {[
                { label: 'HEX', value: picked?.hex ?? '—' },
                { label: 'RGB', value: rgbValue || '—' },
                { label: 'HSL', value: hslValue || '—' },
              ].map(row => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 w-8">
                    {row.label}
                  </span>
                  <span className="flex-1 text-xs font-mono text-slate-700 dark:text-slate-200 truncate">
                    {row.value}
                  </span>
                  <button
                    onClick={() => row.value !== '—' && handleCopy(row.value)}
                    disabled={row.value === '—'}
                    className="text-xs font-medium text-rose-500 hover:text-rose-600 disabled:text-slate-300 dark:disabled:text-slate-600 disabled:cursor-not-allowed"
                  >
                    {copiedValue === row.value ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
            {picked && (
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                Sampled directly from the {selected.name} crest image at pixel level.
              </p>
            )}
          </div>
        </div>

        {/* Search all teams */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
              placeholder={`Search ${FOOTBALL_TEAMS.length.toLocaleString('en-US')} football teams...`}
              aria-label="Search football teams"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all"
            />
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 self-center whitespace-nowrap">
            {filtered.length.toLocaleString('en-US')} of {FOOTBALL_TEAMS.length.toLocaleString('en-US')} teams
          </span>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center py-12 text-sm text-slate-500 dark:text-slate-400">
            No teams match &ldquo;{search}&rdquo;. Try a club name or team ID.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {visible.map(team => {
                const isActive = team.id === selectedId
                return (
                  <div
                    key={team.id}
                    className={`group rounded-xl border bg-white dark:bg-slate-900 overflow-hidden transition-all ${
                      isActive
                        ? 'border-rose-400 dark:border-rose-500 ring-1 ring-rose-400/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => selectTeam(team.id, true)}
                      className="block w-full text-left"
                      aria-label={`Pick colors from ${team.name} crest`}
                    >
                      <div className="aspect-square bg-white dark:bg-slate-800 flex items-center justify-center overflow-hidden p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={teamImageUrl(team.id)}
                          alt={`${team.name} logo`}
                          loading="lazy"
                          decoding="async"
                          width={192}
                          height={192}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <div className="px-2.5 pt-2 pb-1 flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                          {team.name}
                        </span>
                        <span className="text-[10px] text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          Pick →
                        </span>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 px-2.5 pb-2 pt-1">
                      {team.colors.slice(0, 5).map(color => (
                        <button
                          key={color.hex}
                          onClick={() => handleCopy(color.hex)}
                          title={`Copy ${color.hex} (${color.name})`}
                          aria-label={`Copy ${color.name} ${color.hex}`}
                          className="w-5 h-5 rounded-md border border-black/10 hover:scale-110 transition-transform"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                    </div>
                    <Link
                      href={`/${team.slug}/`}
                      prefetch={false}
                      className="block border-t border-slate-100 dark:border-slate-800 px-2.5 py-1.5 text-center text-[10px] font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                    >
                      {`View ${team.name} color codes →`}
                    </Link>
                  </div>
                )
              })}
            </div>

            {visibleCount < filtered.length && (
              <div className="text-center mt-6">
                <button
                  onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
                  className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold transition-colors"
                >
                  Load more teams ({(filtered.length - visibleCount).toLocaleString('en-US')} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </ToolContent>
  )
}
