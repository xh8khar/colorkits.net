'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import type { FlagCountry } from '@/lib/flagData'
import { buildFlagColorCodes, buildFlagCssVariables, buildFlagFaq } from '@/lib/flagColors'
import { rgbToHexValues, rgbToHslValues } from '@/lib/converters'
import { useToast } from '@/components/ui/Toast'

const IMG_BASE = 'https://img.singhs.com.np/country/'

interface CountryFlagPageProps {
  country: FlagCountry
  related: FlagCountry[]
}

interface PickedColor {
  r: number
  g: number
  b: number
  hex: string
}

function countryPath(id: string): string {
  return `/${id.replace(/_/g, '-')}-flag-colors-codes/`
}

function imageUrl(id: string): string {
  return `${IMG_BASE}${id}.png`
}

export default function CountryFlagPage({ country, related }: CountryFlagPageProps) {
  const [picked, setPicked] = useState<PickedColor | null>(null)
  const [imageReady, setImageReady] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [copiedValue, setCopiedValue] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { addToast } = useToast()

  const codes = useMemo(() => buildFlagColorCodes(country), [country])
  const cssVars = useMemo(() => buildFlagCssVariables(country), [country])
  const faq = useMemo(() => buildFlagFaq(country, codes), [country, codes])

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
    img.src = imageUrl(country.id)
    return () => { cancelled = true }
  }, [country.id])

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
  const pickedCss = picked
    ? `--flag-${country.id.replace(/_/g, '-')}-picked: ${picked.hex};`
    : ''

  const hexList = country.colors.map(c => c.hex).join(', ')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500 dark:text-slate-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-rose-500 transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/country-flag-colors/" className="hover:text-rose-500 transition-colors">Country Flag Colors</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-700 dark:text-slate-300 font-medium">{country.name} Flag Colors &amp; Codes</li>
        </ol>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
          {`${country.name} Flag Colors & Codes`}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          The {country.name} flag uses {country.colors.length} primary color
          {country.colors.length === 1 ? '' : 's'}:{' '}
          <strong className="text-slate-700 dark:text-slate-200">{hexList}</strong>. Find the exact HEX, RGB,
          HSL, HSV and CMYK values below, click the flag image to pick any pixel color, or copy the ready-made CSS
          variables for your project.
        </p>
      </header>

      {/* Flag image picker + palette */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 mb-10">
        <div className="lg:col-span-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Pick Colors from the {country.name} Flag
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Click or drag anywhere on the flag image to sample the exact pixel color.
          </p>
          <div className="relative rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            {imageError ? (
              <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Could not load the {country.name} flag image.
                <a
                  href={imageUrl(country.id)}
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
                aria-label={`${country.name} flag image. Click to pick a color.`}
                className={`w-full max-w-[480px] h-auto block touch-none ${imageReady ? 'cursor-crosshair' : 'opacity-0'}`}
              />
            )}
            {!imageReady && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-slate-400 dark:text-slate-500 animate-pulse">
                  Loading {country.name} flag image…
                </span>
              </div>
            )}
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {country.name} Flag Palette
              </span>
              <button
                onClick={() => handleCopy(hexList, 'all colors')}
                className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400"
              >
                Copy all HEX codes
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {country.colors.map(color => (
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
          {country.name} Flag Color Codes
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Exact color values for every color in the {country.name} flag.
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
              {country.name} Flag Colors CSS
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
          About {country.name} Flag Colors
        </h2>
        <div className="space-y-3 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            The flag of {country.name} features {country.colors.length} primary color
            {country.colors.length === 1 ? '' : 's'}:{' '}
            {country.colors.map((c, i) => (
              <span key={c.hex}>
                {i > 0 && (i === country.colors.length - 1 ? ' and ' : ', ')}
                <strong className="text-slate-700 dark:text-slate-200">{c.name}</strong> ({c.hex})
              </span>
            ))}
            . The palette above is extracted directly from the official {country.name} flag artwork, so the
            HEX, RGB, HSL, HSV and CMYK values match the source image you see on this page.
          </p>
          <p>
            Use these {country.name} flag color codes for web design, UI themes, branding, presentations,
            classroom projects or print work. For CSS, copy the custom properties block above and reference
            each color with <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-rose-600 dark:text-rose-400">var(--flag-{country.id.replace(/_/g, '-')}-…)</code>.
            Need a different shade? Click the flag image to sample any pixel, then copy the picked HEX, RGB or
            HSL value.
          </p>
          <p>
            Looking for another country?{' '}
            <Link href="/country-flag-colors/" className="text-rose-500 hover:underline font-medium">
              Browse all country flag colors
            </Link>{' '}
            on one page with the interactive flag color picker.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          {country.name} Flag Colors — FAQ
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

      {/* Related flags */}
      {related.length > 0 && (
        <section className="pb-8">
          <div className="flex items-end justify-between gap-3 mb-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Related Flag Colors</h2>
            <Link
              href="/country-flag-colors/"
              className="text-xs font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap"
            >
              View all flags →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map(c => (
              <Link
                key={c.id}
                href={countryPath(c.id)}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm transition-all"
              >
                <div className="aspect-[3/2] bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl(c.id)}
                    alt={`Flag of ${c.name}`}
                    loading="lazy"
                    decoding="async"
                    width={300}
                    height={200}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="px-2.5 py-2">
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 truncate group-hover:text-rose-500 transition-colors">
                    {c.name} Flag Colors
                  </span>
                  <span className="mt-1 flex gap-1">
                    {c.colors.slice(0, 5).map(color => (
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
