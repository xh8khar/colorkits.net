'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import type { FootballTeam } from '@/lib/teamData'
import { buildTeamColorCodes, buildTeamCssVariables, buildTeamFaq, teamCssPrefix } from '@/lib/teamColors'
import { rgbToHexValues, rgbToHslValues } from '@/lib/converters'
import { useToast } from '@/components/ui/Toast'

const IMG_BASE = 'https://img.singhs.com.np/team/'

interface TeamColorPageProps {
  team: FootballTeam
  related: FootballTeam[]
}

interface PickedColor {
  r: number
  g: number
  b: number
  hex: string
}

function imageUrl(id: string): string {
  return `${IMG_BASE}${id}.png`
}

export default function TeamColorPage({ team, related }: TeamColorPageProps) {
  const [picked, setPicked] = useState<PickedColor | null>(null)
  const [imageReady, setImageReady] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [copiedValue, setCopiedValue] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { addToast } = useToast()

  const codes = useMemo(() => buildTeamColorCodes(team), [team])
  const cssVars = useMemo(() => buildTeamCssVariables(team), [team])
  const faq = useMemo(() => buildTeamFaq(team, codes), [team, codes])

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
    img.src = imageUrl(team.id)
    return () => { cancelled = true }
  }, [team.id])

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

  const handleCopy = useCallback(async (value: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedValue(label ?? value)
      addToast(`Copied ${label ?? value}`, 'success')
      setTimeout(() => setCopiedValue(''), 1500)
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])

  const pickedRgb = picked ? `rgb(${picked.r}, ${picked.g}, ${picked.b})` : ''
  const pickedHsl = picked
    ? (() => {
        const [h, s, l] = rgbToHslValues(picked.r, picked.g, picked.b)
        return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
      })()
    : ''
  const pickedCss = picked ? `${teamCssPrefix(team)}-picked: ${picked.hex};` : ''

  const hexList = team.colors.map(c => c.hex).join(', ')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500 dark:text-slate-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-rose-500 transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/football-team-colors/" className="hover:text-rose-500 transition-colors">Football Team Colors</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-700 dark:text-slate-300 font-medium">{team.name} Color Codes</li>
        </ol>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
          {team.name} Color Codes
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          The {team.name} crest uses {team.colors.length} primary color
          {team.colors.length === 1 ? '' : 's'}:{' '}
          <strong className="text-slate-700 dark:text-slate-200">{hexList}</strong>. Find the exact HEX, RGB,
          HSL, HSV and CMYK values below, click the crest image to pick any pixel color, or copy the ready-made CSS
          variables for your project.
        </p>
      </header>

      {/* Crest color picker + palette */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 mb-10">
        <div className="lg:col-span-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Pick Colors from the {team.name} Crest
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Click or drag anywhere on the team logo to sample the exact pixel color.
          </p>
          <div className="relative rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            {imageError ? (
              <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Could not load the {team.name} crest image.
                <a
                  href={imageUrl(team.id)}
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
                aria-label={`${team.name} crest image. Click to pick a color.`}
                width={192}
                  height={192}
                  className={`w-[192px] h-[192px] max-w-full block touch-none ${imageReady ? 'cursor-crosshair' : 'opacity-0'}`}
              />
            )}
            {!imageReady && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-slate-400 dark:text-slate-500 animate-pulse">
                  Loading {team.name} crest…
                </span>
              </div>
            )}
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {team.name} Team Palette
              </span>
              <button
                onClick={() => handleCopy(hexList, 'all colors')}
                className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400"
              >
                Copy all HEX codes
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {team.colors.map(color => (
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
                    <span className="block text-[11px] font-mono text-slate-700 dark:text-slate-200">
                      {color.hex}
                    </span>
                    <span className="block text-[10px] text-slate-400 dark:text-slate-500">{color.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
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
              { label: 'RGB', value: pickedRgb || '—' },
              { label: 'HSL', value: pickedHsl || '—' },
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
            <button
              onClick={() => handleCopy(pickedCss, 'CSS variable')}
              className="text-left text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-rose-500 transition-colors truncate"
            >
              {pickedCss} — click to copy
            </button>
          )}
        </div>
      </div>

      {/* Color codes */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
          {team.name} Color Codes
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Exact color values extracted from the {team.name} crest.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {codes.map(code => (
            <div
              key={code.hex}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div
                className="h-20 sm:h-24 flex items-end justify-between p-3"
                style={{ backgroundColor: code.hex }}
              >
                <span className="font-mono text-sm font-bold text-white mix-blend-difference">
                  {code.hex}
                </span>
                <span className="text-xs font-medium text-white mix-blend-difference">
                  {code.name}
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { label: 'HEX', value: code.hex },
                  { label: 'RGB', value: code.rgb },
                  { label: 'HSL', value: code.hsl },
                  { label: 'HSV', value: code.hsv },
                  { label: 'CMYK', value: code.cmyk },
                ].map(row => (
                  <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 w-10 shrink-0">
                      {row.label}
                    </span>
                    <span className="flex-1 text-xs font-mono text-slate-700 dark:text-slate-200 truncate">
                      {row.value}
                    </span>
                    <button
                      onClick={() => handleCopy(row.value)}
                      className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 shrink-0"
                    >
                      {copiedValue === row.value ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CSS variables */}
      <section className="mb-12">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {team.name} Colors CSS
            </h2>
            <button
              onClick={() => handleCopy(cssVars, 'CSS variables')}
              className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400"
            >
              {copiedValue === 'CSS variables' ? 'Copied' : 'Copy CSS'}
            </button>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto leading-relaxed">
            {cssVars}
          </pre>
        </div>
      </section>

      {/* About */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          About {team.name} Colors
        </h2>
        <div className="space-y-3 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            The {team.name} crest features {team.colors.length} primary color
            {team.colors.length === 1 ? '' : 's'}:{' '}
            {team.colors.map((c, i) => (
              <span key={c.hex}>
                {i > 0 && (i === team.colors.length - 1 ? ' and ' : ', ')}
                <strong className="text-slate-700 dark:text-slate-200">{c.name}</strong> ({c.hex})
              </span>
            ))}
            . The palette above is extracted directly from the {team.name} logo artwork, so the HEX, RGB, HSL,
            HSV and CMYK values match the source image shown on this page.
          </p>
          <p>
            Use these {team.name} color codes for fan projects, web design, UI themes, matchday graphics,
            presentations or print work. For CSS, copy the custom properties block above and reference each
            color with <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-rose-600 dark:text-rose-400">var({teamCssPrefix(team)}-…)</code>.
            Need a shade that is not in the palette? Click the crest image to sample any pixel, then copy the
            picked HEX, RGB or HSL value.
          </p>
          <p>
            Looking for another club?{' '}
            <Link href="/football-team-colors/" className="text-rose-500 hover:underline font-medium">
              Browse all football team colors
            </Link>{' '}
            on one page with the interactive crest color picker.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          {team.name} Colors — FAQ
        </h2>
        <div className="space-y-2">
          {faq.map(item => (
            <details
              key={item.q}
              className="group border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
            >
              <summary className="cursor-pointer list-none w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                <span>{item.q}</span>
                <svg className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Related teams */}
      {related.length > 0 && (
        <section className="pb-8">
          <div className="flex items-end justify-between gap-3 mb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Related Team Colors</h2>
            <Link
              href="/football-team-colors/"
              className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap"
            >
              View all teams →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {related.map(t => (
              <Link
                key={t.id}
                href={`/${t.slug}/`} prefetch={false}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm transition-all"
              >
                <div className="bg-white dark:bg-slate-800 flex items-center justify-center overflow-hidden p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl(t.id)}
                    alt={`${t.name} logo`}
                    loading="lazy"
                    decoding="async"
                    width={192}
                    height={192}
                    className="w-[192px] h-[192px] max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="px-2.5 py-2">
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 truncate group-hover:text-rose-500 transition-colors">
                    {t.name} Colors
                  </span>
                  <span className="mt-1 flex gap-1">
                    {t.colors.slice(0, 5).map(color => (
                      <span
                        key={color.hex}
                        className="w-3.5 h-3.5 rounded border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
