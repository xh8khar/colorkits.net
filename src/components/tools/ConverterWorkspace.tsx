'use client'

import { useCallback, useMemo, useState } from 'react'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import ColorPanelPicker from './ColorPanelPicker'
import {
  colorFormatDetector,
  cssColorConverter,
  rgbToHex,
  rgbaToHex,
  hslToHex,
  hslaToHex,
  hsvToHex,
  cmykToHex,
  hwbToHex,
  labToHex,
  lchToHex,
  oklabToHex,
  oklchToHex,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  hexToHwb,
  hexToLab,
  hexToLch,
  hexToOklab,
  hexToOklch,
} from '@/lib/converters'

const FORMAT_LABEL: Record<string, string> = {
  hex: 'HEX', rgb: 'RGB', rgba: 'RGBA', hsl: 'HSL', hsla: 'HSLA',
  hsv: 'HSV', cmyk: 'CMYK', hwb: 'HWB', lab: 'LAB', lch: 'LCH',
  oklab: 'OKLAB', oklch: 'OKLCH', name: 'Named Color',
}

const FORMAT_BADGE: Record<string, string> = {
  hex: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/30',
  rgb: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-300 dark:border-green-500/30',
  rgba: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30',
  hsl: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/30',
  hsla: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-500/30',
  hsv: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30',
  cmyk: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30',
  hwb: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-500/10 dark:text-pink-300 dark:border-pink-500/30',
  lab: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/30',
  lch: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30',
  oklab: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/30',
  oklch: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-300 dark:border-orange-500/30',
  name: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:border-slate-500/30',
}

interface ConverterWorkspaceProps {
  title: string
  description: string
  convertFn: (input: string) => string | Promise<string>
  reverseFn?: (input: string) => string | Promise<string>
  exampleInput?: string
  colorPreview?: string
  bidirectional?: boolean
  toolId?: string
}

function normalizeHex(value: string): string | null {
  let s = value.trim().replace(/^#/, '')
  if (!/^[0-9a-fA-F]+$/.test(s)) return null
  if (s.length === 3 || s.length === 4) s = s.slice(0, 3).split('').map(c => c + c).join('')
  if (s.length === 8) s = s.slice(0, 6)
  if (s.length !== 6) return null
  return `#${s.toLowerCase()}`
}

function inputToBaseHex(input: string): string | null {
  const s = input.trim()
  if (!s) return null
  try {
    const fmt = colorFormatDetector(s)
    let result: string
    switch (fmt) {
      case 'hex': result = '#' + s.replace(/^#/, ''); break
      case 'rgb': result = rgbToHex(s); break
      case 'rgba': result = rgbaToHex(s); break
      case 'hsl': result = hslToHex(s); break
      case 'hsla': result = hslaToHex(s); break
      case 'hsv': result = hsvToHex(s); break
      case 'cmyk': result = cmykToHex(s); break
      case 'hwb': result = hwbToHex(s); break
      case 'lab': result = labToHex(s); break
      case 'lch': result = lchToHex(s); break
      case 'oklab': result = oklabToHex(s); break
      case 'oklch': result = oklchToHex(s); break
      case 'name': result = cssColorConverter(s); break
      default: return null
    }
    return normalizeHex(result)
  } catch {
    return null
  }
}

export default function ConverterWorkspace({
  title,
  description,
  convertFn,
  reverseFn,
  exampleInput,
  colorPreview,
  bidirectional,
  toolId,
}: ConverterWorkspaceProps) {
  const { addToast } = useToast()
  const [input, setInput] = useState(exampleInput ?? colorPreview ?? '')
  const [isReversed, setIsReversed] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')

  const conversion = useMemo(() => {
    const value = input.trim()
    if (!value) return { output: '', error: '' }
    try {
      const fn = isReversed && reverseFn ? reverseFn : convertFn
      const result = fn(input)
      if (typeof result !== 'string') return { output: '', error: 'This conversion is still processing. Please try again.' }
      return { output: result, error: '' }
    } catch (e) {
      return { output: '', error: (e as Error).message }
    }
  }, [input, isReversed, convertFn, reverseFn])

  const detectedFormat = useMemo(() => {
    const s = input.trim()
    if (!s) return ''
    try { return colorFormatDetector(s) } catch { return '' }
  }, [input])

  const baseHex = useMemo(() => inputToBaseHex(input), [input])

  const formats = useMemo(() => {
    const base = baseHex ?? (colorPreview ? normalizeHex(colorPreview) : null)
    if (!base) return []
    return [
      { key: 'hex', label: 'HEX', value: base },
      { key: 'rgb', label: 'RGB', value: hexToRgb(base) },
      { key: 'hsl', label: 'HSL', value: hexToHsl(base) },
      { key: 'hsv', label: 'HSV', value: hexToHsv(base) },
      { key: 'cmyk', label: 'CMYK', value: hexToCmyk(base) },
      { key: 'hwb', label: 'HWB', value: hexToHwb(base) },
      { key: 'lab', label: 'LAB', value: hexToLab(base) },
      { key: 'lch', label: 'LCH', value: hexToLch(base) },
      { key: 'oklab', label: 'OKLAB', value: hexToOklab(base) },
      { key: 'oklch', label: 'OKLCH', value: hexToOklch(base) },
    ]
  }, [baseHex, colorPreview])

  const previewColor = baseHex ?? (colorPreview ? normalizeHex(colorPreview) : null) ?? '#f1f5f9'
  const previewText = baseHex ?? colorPreview ?? ''

  const handleCopy = useCallback(async (text: string, key: string) => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      addToast(`Copied ${text.length > 32 ? 'value' : text}`, 'success')
      setTimeout(() => setCopiedKey(prev => (prev === key ? '' : prev)), 1500)
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])

  const handleCopyAll = useCallback(() => {
    if (!formats.length) return
    handleCopy(formats.map(f => `${f.label}: ${f.value}`).join('\n'), 'all')
  }, [formats, handleCopy])

  const handleSwap = useCallback(() => {
    if (!bidirectional || !reverseFn) return
    setIsReversed(prev => !prev)
    setCopiedKey('')
    addToast('Swapped conversion direction', 'info')
  }, [bidirectional, reverseFn, addToast])

  const handleClear = useCallback(() => {
    setInput('')
    setCopiedKey('')
  }, [])

  const formatLabel = detectedFormat ? (FORMAT_LABEL[detectedFormat] ?? detectedFormat.toUpperCase()) : ''
  const formatBadgeClass = detectedFormat
    ? (FORMAT_BADGE[detectedFormat] ?? FORMAT_BADGE.name)
    : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'

  const outputLooksLikeHex = /^#?[0-9a-fA-F]{3,8}$/.test(conversion.output.trim())
  const resultSwatch = outputLooksLikeHex
    ? normalizeHex(conversion.output)
    : baseHex ?? (conversion.output && /^rgba?\(/i.test(conversion.output) ? inputToBaseHex(conversion.output) : null)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Color Converter
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live conversion
          </span>
          <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">10 color formats</span>
          <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">One-click copy</span>
        </div>
      </div>

      {/* Main workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
        {/* Input card */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Input Color</span>
              {formatLabel ? (
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${formatBadgeClass}`}>
                  {formatLabel}
                </span>
              ) : (
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${formatBadgeClass}`}>Auto-detect</span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {exampleInput && (
                <button
                  onClick={() => { setInput(exampleInput); setCopiedKey('') }}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Load Example
                </button>
              )}
              {input && (
                <button
                  onClick={handleClear}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Paste a HEX, RGB, HSL, CMYK, HWB, LAB or named color..."
            aria-label="Color input"
            spellCheck={false}
            className="w-full flex-1 min-h-[180px] p-4 font-mono text-base sm:text-lg bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-y focus:outline-none"
          />
          <div className="border-t border-slate-200 dark:border-slate-700 p-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                Live Preview
              </span>
              {previewText && (
                <button
                  onClick={() => handleCopy(previewText, 'preview')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  {copiedKey === 'preview' ? (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      Copied
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      Copy value
                    </>
                  )}
                </button>
              )}
            </div>

            <div
              className={`relative h-28 sm:h-32 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 shadow-inner transition-colors duration-200 ${previewText ? '' : 'checkerboard'}`}
              style={previewText ? { backgroundColor: previewColor } : undefined}
            >
              {previewText ? (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-black/40 px-3.5 py-2.5 text-white backdrop-blur-md">
                  <span className="min-w-0 truncate font-mono text-xs sm:text-sm font-semibold tracking-tight">
                    {previewText}
                  </span>
                  <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/90">
                    {baseHex ?? 'preview'}
                  </span>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
                  <span className="rounded-full bg-white/85 dark:bg-slate-900/85 px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 shadow-sm backdrop-blur">
                    Type a color or pick one below to preview it here
                  </span>
                </div>
              )}
            </div>

            <ColorPanelPicker toolId={toolId} onSelect={value => { setInput(value); setCopiedKey('') }} />
          </div>
        </section>

        {/* Result card */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Converted Result</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1 w-1 rounded-full bg-emerald-500" /> Converted
              </span>
            </div>
            {conversion.output && (
              <button
                onClick={() => handleCopy(conversion.output, 'result')}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
              >
                {copiedKey === 'result' ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>

          <div className="flex-1 p-4 flex flex-col gap-4">
            {conversion.error ? (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400">
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold mb-1">Invalid color value</p>
                  <p className="text-xs font-mono break-words">{conversion.error}</p>
                </div>
              </div>
            ) : conversion.output ? (
              <>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Output</div>
                  <code className="block break-all font-mono text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {conversion.output}
                  </code>
                </div>
                {resultSwatch && (
                  <button
                    onClick={() => handleCopy(resultSwatch, 'swatch')}
                    className="group relative h-24 w-full rounded-xl border border-black/10 dark:border-white/10 overflow-hidden cursor-pointer"
                    style={{ backgroundColor: resultSwatch }}
                    title={`Copy ${resultSwatch}`}
                  >
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/35 px-3 py-1.5 text-[11px] font-mono font-semibold text-white backdrop-blur-sm">
                      <span>{resultSwatch}</span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">{copiedKey === 'swatch' ? 'Copied!' : 'Click to copy'}</span>
                    </span>
                  </button>
                )}
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-slate-400 dark:text-slate-500">
                <svg className="w-9 h-9 mb-2 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <p className="text-sm">Result updates instantly as you type.</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/30">
            <Button
              onClick={() => handleCopy(conversion.output, 'result')}
              disabled={!conversion.output}
              size="sm"
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
            >
              {copiedKey === 'result' ? 'Copied!' : 'Copy Result'}
            </Button>
            <Button
              variant="secondary"
              onClick={handleCopyAll}
              disabled={!formats.length}
              size="sm"
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
            >
              {copiedKey === 'all' ? 'Copied All!' : 'Copy All Formats'}
            </Button>
            {bidirectional && reverseFn && (
              <Button variant="ghost" onClick={handleSwap} size="sm" icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>}>
                Swap
              </Button>
            )}
            {exampleInput && (
              <Button variant="ghost" onClick={() => setInput(exampleInput)} size="sm">
                Load Example
              </Button>
            )}
          </div>
        </section>
      </div>

      {/* All formats */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">All Color Formats</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {baseHex ? `Same color expressed in 10 color spaces — from ${baseHex}` : 'Enter a valid color to see it in every format'}
            </p>
          </div>
          {formats.length > 0 && (
            <button
              onClick={handleCopyAll}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              {copiedKey === 'all' ? 'Copied All!' : 'Copy All'}
            </button>
          )}
        </div>
        {formats.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2 p-4">
            {formats.map(f => (
              <button
                key={f.key}
                onClick={() => handleCopy(f.value, f.key)}
                title={`Copy ${f.label}: ${f.value}`}
                className="group text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{f.label}</span>
                  <span className="text-[10px] font-medium text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {copiedKey === f.key ? 'Copied' : 'Copy'}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-xs text-slate-800 dark:text-slate-100 break-all">{f.value}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-slate-400 dark:text-slate-500">
            Waiting for a valid color value…
          </div>
        )}
      </section>
    </div>
  )
}
