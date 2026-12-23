'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolContent from './ToolContent'
import type { ToolContent as ToolContentData } from '@/lib/toolContent'
import { FLAG_COUNTRIES, flagImageUrl } from '@/lib/flagData'
import { flagCountryPath } from '@/lib/flagSlugs'
import { rgbToHexValues, rgbToHslValues } from '@/lib/converters'
import { useToast } from '@/components/ui/Toast'

interface FlagColorExplorerProps {
  title: string
  description: string
  content: ToolContentData
}

interface PickedColor {
  r: number
  g: number
  b: number
  hex: string
}

function toHex(r: number, g: number, b: number): string {
  return rgbToHexValues(r, g, b)
}

export default function FlagColorExplorer({ title, description, content }: FlagColorExplorerProps) {
  const [selectedId, setSelectedId] = useState(FLAG_COUNTRIES[0].id)
  const [search, setSearch] = useState('')
  const [picked, setPicked] = useState<PickedColor | null>(null)
  const [imageError, setImageError] = useState(false)
  const [imageReady, setImageReady] = useState(false)
  const [copiedValue, setCopiedValue] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pickerRef = useRef<HTMLDivElement>(null)
  const { addToast } = useToast()

  const selected = useMemo(
    () => FLAG_COUNTRIES.find(c => c.id === selectedId) ?? FLAG_COUNTRIES[0],
    [selectedId]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return FLAG_COUNTRIES
    return FLAG_COUNTRIES.filter(
      c => c.name.toLowerCase().includes(q) || c.id.replace(/_/g, ' ').includes(q)
    )
  }, [search])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      const maxDim = 600
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight))
      canvas.width = Math.round(img.naturalWidth * scale)
      canvas.height = Math.round(img.naturalHeight * scale)
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      setImageReady(true)
    }
    img.onerror = () => {
      if (!cancelled) setImageError(true)
    }
    img.src = flagImageUrl(selectedId)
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
      setPicked({ r, g, b, hex: toHex(r, g, b) })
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

  const selectFlag = useCallback((id: string, scroll = false) => {
    setSelectedId(id)
    setPicked(null)
    setImageError(false)
    setImageReady(false)
    if (scroll) {
      setSearch('')
      pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const rgbValue = picked ? `rgb(${picked.r}, ${picked.g}, ${picked.b})` : ''
  const hslValue = picked
    ? (() => {
        const [h, s, l] = rgbToHslValues(picked.r, picked.g, picked.b)
        return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
      })()
    : ''

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl">{description}</p>
        </div>

        {/* Interactive flag color picker */}
        <div
          ref={pickerRef}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 mb-10"
        >
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Pick Colors from {selected.name}&apos;s Flag
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Click or drag anywhere on the flag image to sample the exact color.
                </p>
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="sr-only">Choose a country</span>
                <select
                  value={selectedId}
                  onChange={e => selectFlag(e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
                >
                  {FLAG_COUNTRIES.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              {imageError ? (
                <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Could not load the flag image.
                  <a
                    href={flagImageUrl(selectedId)}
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
                  aria-label={`${selected.name} flag image. Click to pick a color.`}
                  className={`w-full max-w-[420px] h-auto block touch-none ${imageReady ? 'cursor-crosshair' : 'opacity-0'}`}
                />
              )}
              {!imageReady && !imageError && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-slate-400 dark:text-slate-500 animate-pulse">Loading flag image…</span>
                </div>
              )}
            </div>

            {selected.colors.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Flag Palette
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
                Sampled directly from the {selected.name} flag image at pixel level — colors are exact to the source file.
              </p>
            )}
          </div>
        </div>

        {/* Search all flags */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${FLAG_COUNTRIES.length} countries and territories...`}
              aria-label="Search countries"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all"
            />
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 self-center whitespace-nowrap">
            {filtered.length} of {FLAG_COUNTRIES.length} flags
          </span>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center py-12 text-sm text-slate-500 dark:text-slate-400">
            No flags match &ldquo;{search}&rdquo;. Try a country or territory name.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map(country => {
              const isActive = country.id === selectedId
              return (
                <div
                  key={country.id}
                  className={`group rounded-xl border bg-white dark:bg-slate-900 overflow-hidden transition-all ${
                    isActive
                      ? 'border-rose-400 dark:border-rose-500 ring-1 ring-rose-400/40'
                      : 'border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => selectFlag(country.id, true)}
                    className="block w-full text-left"
                    aria-label={`Pick colors from ${country.name} flag`}
                  >
                    <div className="aspect-[3/2] bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={flagImageUrl(country.id)}
                        alt={`Flag of ${country.name}`}
                        loading="lazy"
                        decoding="async"
                        width={300}
                        height={200}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="px-2.5 pt-2 pb-1 flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                        {country.name}
                      </span>
                      <span className="text-[10px] text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        Pick →
                      </span>
                    </div>
                  </button>
                  <div className="flex items-center gap-1 px-2.5 pb-2 pt-1">
                    {country.colors.slice(0, 5).map(color => (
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
                    href={flagCountryPath(country.id)}
                    className="block border-t border-slate-100 dark:border-slate-800 px-2.5 py-1.5 text-center text-[10px] font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    {`View ${country.name} colors & codes →`}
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
