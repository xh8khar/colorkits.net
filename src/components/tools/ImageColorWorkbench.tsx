'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { rgbToHexValues, rgbToHslValues } from '@/lib/converters'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { CheckIcon, CopyIcon, readableText, useCopyValue } from './ReferenceUi'

interface PickedColor {
  r: number
  g: number
  b: number
  hex: string
}

interface WorkbenchColor {
  hex: string
  name: string
}

interface ImageColorWorkbenchProps {
  imageUrl: string
  imageAlt: string
  title: string
  description: string
  colors: WorkbenchColor[]
  media?: 'crest' | 'flag'
  cssPrefix?: string
  action?: ReactNode
  hint?: string
}

export default function ImageColorWorkbench({
  imageUrl,
  imageAlt,
  title,
  description,
  colors,
  media = 'crest',
  cssPrefix,
  action,
  hint,
}: ImageColorWorkbenchProps) {
  const [picked, setPicked] = useState<PickedColor | null>(null)
  const [recent, setRecent] = useState<PickedColor[]>([])
  const [marker, setMarker] = useState<{ x: number; y: number } | null>(null)
  const [imageReady, setImageReady] = useState(false)
  const [imageError, setImageError] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { addToast } = useToast()
  const { copy, copiedKey } = useCopyValue()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      const maxDim = media === 'flag' ? 640 : 320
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
    img.src = imageUrl
    return () => { cancelled = true }
  }, [imageUrl, media])

  const sampleAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas || !imageReady) return
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const relX = (clientX - rect.left) / rect.width
    const relY = (clientY - rect.top) / rect.height
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return
    const x = Math.floor(relX * canvas.width)
    const y = Math.floor(relY * canvas.height)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx || x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return
    try {
      const [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data
      if (a < 10) return
      const next: PickedColor = { r, g, b, hex: rgbToHexValues(r, g, b) }
      setMarker({ x: relX * 100, y: relY * 100 })
      setPicked(next)
      setRecent(prev => [next, ...prev.filter(item => item.hex !== next.hex)].slice(0, 6))
    } catch {
      addToast('Could not read the pixel color', 'error')
    }
  }, [imageReady, addToast])

  const rgbValue = picked ? `rgb(${picked.r}, ${picked.g}, ${picked.b})` : ''
  const hslValue = picked
    ? (() => {
        const [h, s, l] = rgbToHslValues(picked.r, picked.g, picked.b)
        return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
      })()
    : ''
  const pickedCss = picked && cssPrefix ? `--${cssPrefix}-picked: ${picked.hex};` : ''

  const valueRows = [
    { label: 'HEX', value: picked?.hex.toUpperCase() ?? '—' },
    { label: 'RGB', value: rgbValue || '—' },
    { label: 'HSL', value: hslValue || '—' },
  ]

  const hexList = colors.map(c => c.hex).join(', ')

  return (
    <section className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 sm:px-6 pt-5 sm:pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-2xl">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
        </div>
        {action}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-6">
        <div className="lg:col-span-7 space-y-5">
          <div className={`relative rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden checkerboard flex items-center justify-center ${media === 'flag' ? 'p-4 sm:p-6 min-h-[220px]' : 'p-5 sm:p-8 min-h-[300px]'}`}>
            {imageError ? (
              <div className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">
                Could not load the image.
                <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="block mt-1 text-rose-500 hover:underline">
                  Open image in a new tab
                </a>
              </div>
            ) : (
              <div className={`relative inline-flex max-w-full ${media === 'flag' ? 'w-full max-w-[520px]' : ''}`}>
                <canvas
                  ref={canvasRef}
                  onPointerDown={e => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    sampleAt(e.clientX, e.clientY)
                  }}
                  onPointerMove={e => {
                    if (e.buttons === 1) sampleAt(e.clientX, e.clientY)
                  }}
                  aria-label={`${imageAlt}. Click or drag to pick a color.`}
                  className={`block touch-none select-none max-w-full ${media === 'flag' ? 'w-full h-auto' : 'max-h-[280px] w-auto h-auto'} ${imageReady ? 'cursor-crosshair' : 'opacity-0'}`}
                />
                {marker && imageReady && picked && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_2px_rgba(15,23,42,0.65),0_4px_12px_rgba(0,0,0,0.4)] transition-[left,top] duration-75"
                    style={{ left: `${marker.x}%`, top: `${marker.y}%`, backgroundColor: picked.hex }}
                  />
                )}
              </div>
            )}
            {!imageReady && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-300 animate-pulse">Loading image…</span>
              </div>
            )}
            {imageReady && (
              <span className="pointer-events-none absolute bottom-3 right-3 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l5 5m-5-5l-4.5 4.5M15 15V9a6 6 0 00-12 0v6a6 6 0 0012 0zm-6-3h.01" />
                </svg>
                Click or drag to sample
              </span>
            )}
          </div>

          {colors.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Extracted Palette</span>
                <button
                  onClick={() => copy(hexList, 'all palette colors')}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
                >
                  {copiedKey === 'all palette colors' ? <CheckIcon className="w-3 h-3" /> : <CopyIcon className="w-3 h-3" />}
                  {copiedKey === 'all palette colors' ? 'Copied all' : 'Copy all HEX'}
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                {colors.map(color => {
                  const fg = readableText(color.hex)
                  const isCopied = copiedKey === `${color.name} ${color.hex}`
                  return (
                    <button
                      key={color.hex}
                      onClick={() => copy(color.hex, `${color.name} ${color.hex}`)}
                      title={`Copy ${color.name} ${color.hex}`}
                      className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden text-left transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer"
                    >
                      <span className="flex h-14 sm:h-16 items-end justify-end p-1.5" style={{ backgroundColor: color.hex, color: fg }}>
                        {isCopied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-80 transition-opacity" />}
                      </span>
                      <span className="block px-2.5 py-2">
                        <span className="block truncate text-[11px] font-semibold text-slate-700 dark:text-slate-200">{color.name}</span>
                        <span className="mt-0.5 block font-mono text-[10px] text-slate-500 dark:text-slate-400">{color.hex.toUpperCase()}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/30 overflow-hidden flex flex-col h-full">
            <div className="relative h-40 sm:h-44 checkerboard">
              <div className="absolute inset-0 transition-colors duration-150" style={{ backgroundColor: picked ? picked.hex : 'transparent' }} />
              {picked ? (
                <div className="relative h-full flex flex-col justify-end p-4" style={{ color: readableText(picked.hex) }}>
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-75">Sampled color</span>
                  <span className="font-mono text-2xl font-bold tracking-tight">{picked.hex.toUpperCase()}</span>
                </div>
              ) : (
                <div className="relative h-full flex flex-col items-center justify-center gap-2 text-center px-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 15l5 5m-5-5l-4.5 4.5M15 15V9a6 6 0 00-12 0v6a6 6 0 0012 0zm-6-3h.01" />
                    </svg>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Click or drag on the image to sample a pixel color</span>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
              <div className="space-y-1.5">
                {valueRows.map(row => (
                  <div key={row.label} className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2">
                    <span className="w-8 shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{row.label}</span>
                    <span className={`flex-1 min-w-0 truncate font-mono text-xs ${picked ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'}`}>{row.value}</span>
                    <button
                      onClick={() => copy(row.value, row.label)}
                      disabled={!picked}
                      aria-label={`Copy ${row.label}`}
                      title={`Copy ${row.label}`}
                      className={`shrink-0 rounded-md p-1.5 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                        copiedKey === row.label ? 'text-emerald-500' : 'text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10'
                      }`}
                    >
                      {copiedKey === row.label ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>

              <Button
                className="w-full justify-center"
                onClick={() => copy(picked?.hex ?? '', 'HEX')}
                disabled={!picked}
                icon={copiedKey === 'HEX' ? <CheckIcon /> : <CopyIcon />}
              >
                {copiedKey === 'HEX' ? 'HEX copied' : 'Copy HEX'}
              </Button>

              {pickedCss && picked && (
                <button
                  onClick={() => copy(pickedCss, 'CSS variable')}
                  title="Click to copy CSS variable"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-white/60 dark:bg-slate-900/60 px-3 py-2 text-left font-mono text-[11px] text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <span className="truncate">{pickedCss}</span>
                  {copiedKey === 'CSS variable' ? <CheckIcon className="w-3.5 h-3.5 shrink-0 text-emerald-500" /> : <CopyIcon className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100" />}
                </button>
              )}

              {recent.length > 0 && (
                <div className="pt-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Recent samples</span>
                  <div className="flex flex-wrap gap-1.5">
                    {recent.map(item => (
                      <button
                        key={item.hex}
                        onClick={() => {
                          setPicked(item)
                          copy(item.hex, 'HEX')
                        }}
                        title={`Copy ${item.hex}`}
                        aria-label={`Copy ${item.hex}`}
                        className={`h-7 w-7 rounded-lg border transition-transform hover:scale-110 cursor-pointer ${picked?.hex === item.hex ? 'border-rose-500 ring-2 ring-rose-500/30' : 'border-black/10 dark:border-white/20'}`}
                        style={{ backgroundColor: item.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-auto pt-1 text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
                {hint ?? 'Tip: drag across the image to scan colors live. Every sample is read from the original artwork in your browser.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
