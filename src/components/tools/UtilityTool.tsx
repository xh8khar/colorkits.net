'use client'

import { useState, useCallback, useEffect, useRef, useMemo, type ReactNode } from 'react'
import ToolContent from './ToolContent'
import { getToolContent } from '@/lib/toolContent'
import { usePathname } from 'next/navigation'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import {
  colorName,
  randomColor,
  deltaE,
  complementaryColor,
  analogousColors,
  triadicColors,
  tetradicColors,
  splitComplementary,
  hexToRgbValues,
  rgbToHexValues,
  hslToRgbValues,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  hexToLab,
  hexToLch,
  hexToOklab,
  hexToOklch,
} from '@/lib/converters'

type UtilityType =
  | 'color-name'
  | 'similarity'
  | 'duplicate'
  | 'delta-e'
  | 'random'
  | 'color-wheel'
  | 'exporter'
  | 'importer'
  | 'css-variables'
  | 'tailwind-theme'
  | 'figma'
  | 'ase'
  | 'scss'
  | 'json-palette'
  | 'android-xml'
  | 'swift-assets'
  | 'flutter-theme'
  | 'react-theme'
  | 'design-tokens'
  | 'playground'

interface UtilityToolProps {
  title: string
  description: string
  utilityType: UtilityType
}

interface PaletteEntry {
  name: string
  hex: string
}

const utilityLabels: Record<UtilityType, string> = {
  'color-name': 'Color Name',
  similarity: 'Color Similarity',
  duplicate: 'Duplicate Finder',
  'delta-e': 'Delta E Calculator',
  random: 'Random Color',
  'color-wheel': 'Color Wheel',
  exporter: 'Palette Exporter',
  importer: 'Palette Importer',
  'css-variables': 'CSS Variables',
  'tailwind-theme': 'Tailwind Theme',
  figma: 'Figma Export',
  ase: 'Adobe ASE Export',
  scss: 'SCSS Variables',
  'json-palette': 'JSON Palette',
  'android-xml': 'Android XML',
  'swift-assets': 'Swift Assets',
  'flutter-theme': 'Flutter Theme',
  'react-theme': 'React Theme',
  'design-tokens': 'Design Tokens',
  playground: 'Color Playground',
}

const utilitySubtitle: Record<UtilityType, string> = {
  'color-name': 'Enter any hex color to find its closest CSS color name.',
  random: 'Generate random colors with instant HEX, RGB, HSL and more values.',
  similarity: 'Compare two colors using Delta E (CIE76) color difference.',
  duplicate: 'Find duplicate or near-duplicate colors with Delta E comparison.',
  'delta-e': 'Calculate the perceptual difference between two colors.',
  'design-tokens': 'Generate W3C Design Tokens JSON from your colors.',
  'flutter-theme': 'Generate Dart ThemeData code for Flutter Material Design.',
  'react-theme': 'Generate React Context, Provider and hook code for your theme.',
  'tailwind-theme': 'Generate a tailwind.config.js theme extension.',
  'css-variables': 'Generate CSS custom properties inside a :root block.',
  scss: 'Generate SCSS variable declarations from your palette.',
  'android-xml': 'Generate Android colors.xml color resources.',
  'swift-assets': 'Generate a SwiftUI Color extension for your app assets.',
  figma: 'Export your palette in Figma-compatible JSON format.',
  ase: 'Generate Adobe Swatch Exchange color descriptions.',
  importer: 'Paste hex colors, CSS or JSON and extract every color.',
  exporter: 'Export your palette as structured JSON.',
  'json-palette': 'Generate a clean JSON color palette for your projects.',
  'color-wheel': 'Click or drag on the wheel to explore color relationships.',
  playground: 'Experiment with multiple colors and preview them in real time.',
}

function useCopy() {
  const { addToast } = useToast()
  return useCallback(async (text: string, label = 'Value') => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      addToast(`${label} copied`, 'success')
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])
}

function CopyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  )
}

function PlusIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  )
}

function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

function UtilityHeader({
  title,
  description,
  utilityType,
}: {
  title: string
  description: string
  utilityType: UtilityType
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
          Utility · {utilityLabels[utilityType]}
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">{title}</h1>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2 text-[11px] font-medium">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live results
        </span>
        <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">Runs in your browser</span>
        <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">One-click copy</span>
      </div>
    </div>
  )
}

function Panel({
  title,
  subtitle,
  actions,
  children,
  className = '',
}: {
  title?: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden ${className}`}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
          <div>
            {title && <h2 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h2>}
            {subtitle && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

function CodePanel({
  code,
  title = 'Generated Code',
  filename,
  language,
}: {
  code: string
  title?: string
  filename?: string
  language?: string
}) {
  const copy = useCopy()
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
          {filename && <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{filename}</p>}
        </div>
        <div className="flex items-center gap-2">
          {language && (
            <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{language}</span>
          )}
          <Button size="sm" variant="secondary" onClick={() => copy(code, title)} disabled={!code} icon={<CopyIcon />}>
            Copy
          </Button>
        </div>
      </div>
      {code ? (
        <pre className="p-4 sm:p-5 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-auto max-h-[480px] whitespace-pre">{code}</pre>
      ) : (
        <div className="p-10 text-center text-sm text-slate-400 dark:text-slate-500">Add at least one color to generate output.</div>
      )}
    </section>
  )
}

function ColorPickerField({
  value,
  onChange,
  ariaLabel = 'Color',
}: {
  value: string
  onChange: (hex: string) => void
  ariaLabel?: string
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const isValid = /^#[0-9a-fA-F]{6}$/.test(value)
  const shown = draft ?? value

  return (
    <div className="flex items-center gap-2 min-w-0 flex-1">
      <input
        type="color"
        value={isValid ? value : '#888888'}
        onChange={e => { setDraft(null); onChange(e.target.value) }}
        aria-label={`${ariaLabel} picker`}
        className="h-10 w-10 shrink-0 cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent p-0.5"
      />
      <input
        type="text"
        value={shown}
        onFocus={() => setDraft(value)}
        onChange={e => {
          const next = e.target.value
          setDraft(next)
          if (/^#[0-9a-fA-F]{6}$/.test(next)) onChange(next.toLowerCase())
        }}
        onBlur={() => setDraft(null)}
        spellCheck={false}
        aria-label={`${ariaLabel} hex value`}
        placeholder="#ff0044"
        className="min-w-0 flex-1 w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition"
      />
    </div>
  )
}

function EntryEditor({
  entries,
  onChange,
  addLabel = 'Add Color',
  namePrefix = 'color',
  min = 1,
  max = 12,
}: {
  entries: PaletteEntry[]
  onChange: (entries: PaletteEntry[]) => void
  addLabel?: string
  namePrefix?: string
  min?: number
  max?: number
}) {
  const update = (index: number, field: 'name' | 'hex', val: string) => {
    onChange(entries.map((entry, i) => (i === index ? { ...entry, [field]: val } : entry)))
  }

  const add = () => {
    if (entries.length >= max) return
    onChange([...entries, { name: `${namePrefix}${entries.length + 1}`, hex: '#888888' }])
  }

  const remove = (index: number) => {
    if (entries.length <= min) return
    onChange(entries.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-2">
      {entries.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2">
          <input
            type="text"
            value={entry.name}
            onChange={e => update(i, 'name', e.target.value)}
            aria-label={`${namePrefix} ${i + 1} name`}
            spellCheck={false}
            className="w-24 sm:w-32 shrink-0 px-2.5 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
          <ColorPickerField value={entry.hex} onChange={hex => update(i, 'hex', hex)} ariaLabel={`${entry.name || `Color ${i + 1}`}`} />
          <button
            onClick={() => remove(i)}
            disabled={entries.length <= min}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
            title="Remove color"
            aria-label={`Remove ${entry.name || `color ${i + 1}`}`}
          >
            <XIcon />
          </button>
        </div>
      ))}
      <button
        onClick={add}
        disabled={entries.length >= max}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/20 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
      >
        <PlusIcon />
        {addLabel}
      </button>
    </div>
  )
}

function getTextColor(hex: string): string {
  const [r, g, b] = hexToRgbValues(hex)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#000000' : '#ffffff'
}

function ColorNameFinder() {
  const [hex, setHex] = useState('#ff0044')
  const copy = useCopy()
  const name = useMemo(() => {
    try { return colorName(hex) } catch { return 'Unknown' }
  }, [hex])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Source Color" subtitle="Choose a color or type its HEX code">
          <div className="h-48 w-full rounded-xl border border-black/5 dark:border-white/10 shadow-inner" style={{ backgroundColor: hex }} />
          <div className="mt-4">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">HEX Color</label>
            <ColorPickerField value={hex} onChange={setHex} ariaLabel="Source color" />
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <Panel title="Closest CSS Color Name" subtitle="Nearest standard CSS named color">
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-4">
            <div className="h-16 w-16 shrink-0 rounded-xl border border-black/10 dark:border-white/10 shadow-inner" style={{ backgroundColor: hex }} />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Closest match</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white capitalize truncate">{name}</p>
              <p className="font-mono text-sm text-slate-500 dark:text-slate-400 mt-0.5">{hex}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <Button size="sm" onClick={() => copy(name, 'Color name')} icon={<CopyIcon />}>Copy Name</Button>
            <Button size="sm" variant="secondary" onClick={() => copy(hex, 'HEX')} icon={<CopyIcon />}>Copy HEX</Button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Color names are matched to the nearest standard CSS named color, so the result is an approximation for quick reference.
          </p>
        </Panel>
      </div>
    </div>
  )
}

function RandomColorGenerator() {
  const [color, setColor] = useState(() => randomColor())
  const copy = useCopy()

  const formats = useMemo(() => [
    { label: 'HEX', value: color },
    { label: 'RGB', value: hexToRgb(color) },
    { label: 'HSL', value: hexToHsl(color) },
    { label: 'HSV', value: hexToHsv(color) },
    { label: 'CMYK', value: hexToCmyk(color) },
    { label: 'LAB', value: hexToLab(color) },
    { label: 'LCH', value: hexToLch(color) },
    { label: 'OKLAB', value: hexToOklab(color) },
    { label: 'OKLCH', value: hexToOklch(color) },
  ], [color])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7">
        <Panel title="Random Color" subtitle="Click Generate for a fresh random color">
          <div
            className="h-72 w-full rounded-xl border border-black/5 dark:border-white/10 flex flex-col items-center justify-center gap-2 shadow-inner transition-colors"
            style={{ backgroundColor: color }}
          >
            <span className="font-mono text-3xl sm:text-4xl font-bold tracking-wide" style={{ color: getTextColor(color) }}>{color.toUpperCase()}</span>
            <span className="font-mono text-sm opacity-80" style={{ color: getTextColor(color) }}>{hexToRgb(color)}</span>
          </div>
          <Button
            onClick={() => setColor(randomColor())}
            size="lg"
            className="w-full mt-4"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            }
          >
            Generate New Color
          </Button>
        </Panel>
      </div>
      <div className="lg:col-span-5">
        <Panel
          title="Color Values"
          subtitle="Click any value to copy it"
          actions={
            <Button size="sm" variant="secondary" onClick={() => copy(formats.map(f => `${f.label}: ${f.value}`).join('\n'), 'All formats')}>
              Copy All
            </Button>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {formats.map(({ label, value }) => (
              <button
                key={label}
                onClick={() => copy(value, label)}
                title={`Copy ${label}: ${value}`}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 text-left hover:border-rose-300 dark:hover:border-rose-700 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</span>
                  <span className="text-[10px] font-medium text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
                </span>
                <span className="mt-0.5 block truncate font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">{value}</span>
              </button>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}

function ColorWheel() {
  const [selectedHex, setSelectedHex] = useState('#ff0044')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const draggingRef = useRef(false)
  const copy = useCopy()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const size = canvas.width
    const cx = size / 2
    const cy = size / 2
    const radius = size / 2 - 8
    ctx.clearRect(0, 0, size, size)
    for (let angle = 0; angle < 360; angle += 1) {
      const startAngle = (angle - 90) * Math.PI / 180
      const endAngle = (angle + 1 - 90) * Math.PI / 180
      const [r, g, b] = hslToRgbValues(angle, 100, 50)
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, radius, startAngle, endAngle)
      ctx.closePath()
      ctx.fillStyle = rgbToHexValues(r, g, b)
      ctx.fill()
    }
    ctx.beginPath()
    ctx.arc(cx, cy, radius * 0.65, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
  }, [])

  const harmonies = useMemo(() => {
    try {
      const comp = complementaryColor(selectedHex)
      const analogous = JSON.parse(analogousColors(selectedHex)) as string[]
      const triadic = JSON.parse(triadicColors(selectedHex)) as string[]
      const tetradic = JSON.parse(tetradicColors(selectedHex)) as string[]
      const split = JSON.parse(splitComplementary(selectedHex)) as string[]
      return [
        { label: 'Complementary', colors: [comp] },
        { label: 'Analogous', colors: analogous },
        { label: 'Triadic', colors: triadic },
        { label: 'Tetradic', colors: tetradic },
        { label: 'Split Complementary', colors: split },
      ]
    } catch {
      return []
    }
  }, [selectedHex])

  const pickAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.floor((clientX - rect.left) * (canvas.width / rect.width))
    const y = Math.floor((clientY - rect.top) * (canvas.height / rect.height))
    if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const pixel = ctx.getImageData(x, y, 1, 1).data
    if (pixel[3] === 0) return
    setSelectedHex(rgbToHexValues(pixel[0], pixel[1], pixel[2]))
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Color Wheel" subtitle="Click or drag on the wheel to pick a color">
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              width={300}
              height={300}
              onPointerDown={e => {
                e.currentTarget.setPointerCapture(e.pointerId)
                draggingRef.current = true
                pickAt(e.clientX, e.clientY)
              }}
              onPointerMove={e => { if (draggingRef.current) pickAt(e.clientX, e.clientY) }}
              onPointerUp={() => { draggingRef.current = false }}
              onPointerCancel={() => { draggingRef.current = false }}
              className="w-full max-w-[300px] aspect-square rounded-full cursor-crosshair touch-none select-none border border-slate-200 dark:border-slate-700 shadow-inner bg-white"
            />
          </div>
          <div className="mt-5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Selected Color</label>
            <div className="flex items-center gap-2">
              <ColorPickerField value={selectedHex} onChange={setSelectedHex} ariaLabel="Selected color" />
              <Button size="sm" variant="secondary" onClick={() => copy(selectedHex, 'HEX')} icon={<CopyIcon />}>Copy</Button>
            </div>
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <Panel title="Color Harmonies" subtitle="Click a swatch to copy its HEX value">
          <div className="space-y-3">
            {harmonies.map(h => (
              <div key={h.label} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{h.label}</h3>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">{h.colors.length} {h.colors.length === 1 ? 'color' : 'colors'}</span>
                </div>
                <div className="flex gap-2">
                  {h.colors.map((c, i) => (
                    <button
                      key={`${c}-${i}`}
                      onClick={() => copy(c, `${h.label} color`)}
                      title={`Copy ${c}`}
                      className="group flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <span
                        className="block h-12 w-full rounded-lg border border-black/10 dark:border-white/10 shadow-inner transition-transform group-hover:scale-[1.03]"
                        style={{ backgroundColor: c }}
                      />
                      <span className="mt-1.5 block truncate text-center font-mono text-[10px] text-slate-500 dark:text-slate-400 group-hover:text-rose-500 transition-colors">{c}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}

function ColorSimilarity() {
  const [color1, setColor1] = useState('#ff0044')
  const [color2, setColor2] = useState('#0044ff')

  const score = useMemo(() => {
    try {
      return Math.round(deltaE(color1, color2) * 100) / 100
    } catch {
      return -1
    }
  }, [color1, color2])

  const getLevel = (d: number) => {
    if (d < 1) return { label: 'Imperceptible difference', color: 'text-emerald-500', bg: 'bg-emerald-500' }
    if (d < 2) return { label: 'Very slight difference', color: 'text-green-500', bg: 'bg-green-500' }
    if (d < 5) return { label: 'Slight difference', color: 'text-lime-500', bg: 'bg-lime-500' }
    if (d < 10) return { label: 'Moderate difference', color: 'text-yellow-500', bg: 'bg-yellow-500' }
    if (d < 20) return { label: 'Clear difference', color: 'text-orange-500', bg: 'bg-orange-500' }
    return { label: 'Very different colors', color: 'text-red-500', bg: 'bg-red-500' }
  }

  const level = getLevel(score)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { label: 'Color A', value: color1, setter: setColor1 },
          { label: 'Color B', value: color2, setter: setColor2 },
        ].map(({ label, value, setter }) => (
          <Panel key={label} title={label}>
            <div className="h-28 w-full rounded-xl border border-black/5 dark:border-white/10 shadow-inner mb-4" style={{ backgroundColor: value }} />
            <ColorPickerField value={value} onChange={setter} ariaLabel={label} />
          </Panel>
        ))}
      </div>

      <Panel title="Color Difference Result" subtitle="Delta E (CIE76) perceptual color difference">
        {score >= 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Delta E Score</p>
              <p className={`mt-1 text-5xl font-bold tracking-tight ${level.color}`}>{score}</p>
              <p className={`mt-1 text-xs font-semibold ${level.color}`}>{level.label}</p>
            </div>
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg border border-black/10 dark:border-white/10 shadow-inner shrink-0" style={{ backgroundColor: color1 }} />
                <div className="h-12 w-12 rounded-lg border border-black/10 dark:border-white/10 shadow-inner shrink-0" style={{ backgroundColor: color2 }} />
                <div className="min-w-0 flex-1">
                  <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${level.bg}`}
                      style={{ width: `${Math.min(Math.max(score, 0), 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1.5 text-[10px] text-slate-400 dark:text-slate-500">
                    <span>0 · identical</span>
                    <span>100 · very different</span>
                  </div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                A score closer to 0 means the two colors look nearly identical. Scores below 1 are generally imperceptible to the human eye.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-500">Invalid color input. Use a valid 6-digit HEX color.</p>
        )}
      </Panel>
    </div>
  )
}

function DesignTokenGenerator() {
  const [hex, setHex] = useState('#ff0044')
  const [tokenName, setTokenName] = useState('primary')
  const [tokenType, setTokenType] = useState('color')
  const output = useMemo(
    () => JSON.stringify({ [tokenName]: { $value: hex, $type: tokenType } }, null, 2),
    [hex, tokenName, tokenType]
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Token Settings" subtitle="Configure your design token">
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Token Name</label>
              <input
                type="text"
                value={tokenName}
                onChange={e => setTokenName(e.target.value)}
                spellCheck={false}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Token Type</label>
              <select
                value={tokenType}
                onChange={e => setTokenType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
              >
                <option value="color">Color</option>
                <option value="spacing">Spacing</option>
                <option value="typography">Typography</option>
                <option value="shadow">Shadow</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Value</label>
              <ColorPickerField value={hex} onChange={setHex} ariaLabel="Token color" />
            </div>
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Design Token" filename="tokens.json" language="JSON" code={output} />
      </div>
    </div>
  )
}

function FlutterThemeGenerator() {
  const [colors, setColors] = useState({ primary: '#ff0044', secondary: '#0044ff', surface: '#ffffff', background: '#f8fafc', error: '#ef4444' })

  const output = useMemo(() => {
    const entries = Object.entries(colors).map(([k, v]) => `    ${k}: Color(0xFF${v.replace('#', '')}),`).join('\n')
    return `import 'package:flutter/material.dart';\n\nclass AppTheme {\n  static ThemeData get lightTheme => ThemeData(\n    useMaterial3: true,\n    colorScheme: ColorScheme.light(\n${entries}\n    ),\n  );\n\n  static ThemeData get darkTheme => ThemeData(\n    useMaterial3: true,\n    colorScheme: ColorScheme.dark(\n${entries}\n    ),\n  );\n}`
  }, [colors])

  const update = (key: string, val: string) => setColors(prev => ({ ...prev, [key]: val }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Theme Colors" subtitle="Tune the Material color scheme">
          <div className="space-y-3">
            {Object.entries(colors).map(([key, hex]) => (
              <div key={key}>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">{key}</label>
                <ColorPickerField value={hex} onChange={val => update(key, val)} ariaLabel={`${key} color`} />
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Flutter Theme Code" filename="app_theme.dart" language="Dart" code={output} />
      </div>
    </div>
  )
}

function ReactThemeGenerator() {
  const [themeName, setThemeName] = useState('app')
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    const ctx = themeName.charAt(0).toUpperCase() + themeName.slice(1)
    const colors = entries.map(e => `    ${e.name}: '${e.hex}'`).join(',\n')
    return `import { createContext, useContext, ReactNode } from 'react';\n\nconst ${ctx}ThemeContext = createContext({\n${colors}\n});\n\nexport function ${ctx}ThemeProvider({ children }: { children: ReactNode }) {\n  const theme = { ${entries.map(e => `${e.name}: '${e.hex}'`).join(', ')} };\n  return <${ctx}ThemeContext.Provider value={theme}>{children}</${ctx}ThemeContext.Provider>;\n}\n\nexport function use${ctx}Theme() {\n  return useContext(${ctx}ThemeContext);\n}`
  }, [themeName, entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5 space-y-5">
        <Panel title="Theme Settings">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Theme Name</label>
          <input
            type="text"
            value={themeName}
            onChange={e => setThemeName(e.target.value)}
            spellCheck={false}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
        </Panel>
        <Panel title="Theme Colors" subtitle="Name and color pairs for your React theme">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Color" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="React Theme Code" filename={`${themeName || 'app'}Theme.tsx`} language="TSX" code={output} />
      </div>
    </div>
  )
}

function TailwindThemeGenerator() {
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#f43f5e' },
    { name: 'secondary', hex: '#6366f1' },
    { name: 'accent', hex: '#10b981' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const colors = entries.map(e => `    ${e.name}: {\n      DEFAULT: '${e.hex}',\n    }`).join(',\n')
    return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n${colors}\n      },\n    },\n  },\n}`
  }, [entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Color Families" subtitle="Each family becomes a Tailwind color with a DEFAULT shade">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Color Family" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Tailwind Theme Code" filename="tailwind.config.js" language="JavaScript" code={output} />
      </div>
    </div>
  )
}

function CssVariablesGenerator() {
  const [prefix, setPrefix] = useState('color')
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const vars = entries.map(e => `  --${prefix}-${e.name}: ${e.hex};`).join('\n')
    return `:root {\n${vars}\n}`
  }, [prefix, entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5 space-y-5">
        <Panel title="Variable Settings">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Variable Prefix</label>
          <input
            type="text"
            value={prefix}
            onChange={e => setPrefix(e.target.value)}
            spellCheck={false}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
        </Panel>
        <Panel title="Color Variables" subtitle="Each entry generates a CSS custom property">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Variable" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="CSS Variables" filename="variables.css" language="CSS" code={output} />
      </div>
    </div>
  )
}

function ScssVariablesGenerator() {
  const [prefix, setPrefix] = useState('color')
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    return entries.map(e => `$${prefix}-${e.name}: ${e.hex};`).join('\n')
  }, [prefix, entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5 space-y-5">
        <Panel title="Variable Settings">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Variable Prefix</label>
          <input
            type="text"
            value={prefix}
            onChange={e => setPrefix(e.target.value)}
            spellCheck={false}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
        </Panel>
        <Panel title="SCSS Variables" subtitle="Each entry generates an SCSS variable">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Variable" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="SCSS Variables" filename="variables.scss" language="SCSS" code={output} />
      </div>
    </div>
  )
}

function AndroidXmlGenerator() {
  const [prefix, setPrefix] = useState('app')
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'background', hex: '#ffffff' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const resources = entries.map(e => `    <color name="${prefix}_${e.name}">${e.hex}</color>`).join('\n')
    return `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n${resources}\n</resources>`
  }, [prefix, entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5 space-y-5">
        <Panel title="Resource Settings">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Resource Prefix</label>
          <input
            type="text"
            value={prefix}
            onChange={e => setPrefix(e.target.value)}
            spellCheck={false}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
        </Panel>
        <Panel title="Android Colors" subtitle="Colors are prefixed for your colors.xml resources">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Resource" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Android colors.xml" filename="colors.xml" language="XML" code={output} />
      </div>
    </div>
  )
}

function SwiftAssetsGenerator() {
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const colors = entries.map(e => `    static let ${e.name} = Color(hex: 0x${e.hex.replace('#', '')})`).join('\n')
    return `import SwiftUI\n\nextension Color {\n${colors}\n}`
  }, [entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Swift Color Assets" subtitle="Each entry becomes a SwiftUI Color static property">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Color" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="SwiftUI Theme Code" filename="Color+Theme.swift" language="Swift" code={output} />
      </div>
    </div>
  )
}

function FigmaExport() {
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'Primary', hex: '#ff0044' },
    { name: 'Secondary', hex: '#0044ff' },
    { name: 'Accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const colors = entries.map(e => `    { "name": "${e.name}", "color": { "r": ${(parseInt(e.hex.slice(1, 3), 16) / 255).toFixed(4)}, "g": ${(parseInt(e.hex.slice(3, 5), 16) / 255).toFixed(4)}, "b": ${(parseInt(e.hex.slice(5, 7), 16) / 255).toFixed(4)}, "a": 1 } }`)
    return `{\n  "colors": [\n${colors.join(',\n')}\n  ]\n}`
  }, [entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Palette Colors" subtitle="Names and colors included in your Figma JSON">
          <div className="space-y-2">
            {entries.map((entry, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2">
                <input
                  type="text"
                  value={entry.name}
                  onChange={e => setEntries(entries.map((item, idx) => idx === i ? { ...item, name: e.target.value } : item))}
                  aria-label={`Color ${i + 1} name`}
                  spellCheck={false}
                  className="w-24 sm:w-32 shrink-0 px-2.5 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
                />
                <ColorPickerField
                  value={entry.hex}
                  onChange={hex => setEntries(entries.map((item, idx) => idx === i ? { ...item, hex } : item))}
                  ariaLabel={`${entry.name || `Color ${i + 1}`}`}
                />
                <button
                  onClick={() => { if (entries.length > 1) setEntries(entries.filter((_, idx) => idx !== i)) }}
                  disabled={entries.length <= 1}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                  title="Remove color"
                  aria-label={`Remove ${entry.name || `color ${i + 1}`}`}
                >
                  <XIcon />
                </button>
              </div>
            ))}
            <button
              onClick={() => setEntries([...entries, { name: `Color${entries.length + 1}`, hex: '#888888' }])}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/20 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
            >
              <PlusIcon />
              Add Color
            </button>
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Figma Color Export" filename="figma-colors.json" language="JSON" code={output} />
      </div>
    </div>
  )
}

function AseExport() {
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'Primary', hex: '#ff0044' },
    { name: 'Secondary', hex: '#0044ff' },
    { name: 'Accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    return entries.map(e => {
      const r = (parseInt(e.hex.slice(1, 3), 16) / 255).toFixed(4)
      const g = (parseInt(e.hex.slice(3, 5), 16) / 255).toFixed(4)
      const b = (parseInt(e.hex.slice(5, 7), 16) / 255).toFixed(4)
      return `ASEF version 1.0\n# ${e.name} (${e.hex})\n# RGB: ${r} ${g} ${b}\n---`
    }).join('\n\n')
  }, [entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Swatch Palette" subtitle="Color names and RGB values for your ASE data">
          <div className="space-y-2">
            {entries.map((entry, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2">
                <input
                  type="text"
                  value={entry.name}
                  onChange={e => setEntries(entries.map((item, idx) => idx === i ? { ...item, name: e.target.value } : item))}
                  aria-label={`Swatch ${i + 1} name`}
                  spellCheck={false}
                  className="w-24 sm:w-32 shrink-0 px-2.5 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
                />
                <ColorPickerField
                  value={entry.hex}
                  onChange={hex => setEntries(entries.map((item, idx) => idx === i ? { ...item, hex } : item))}
                  ariaLabel={`${entry.name || `Swatch ${i + 1}`}`}
                />
                <button
                  onClick={() => { if (entries.length > 1) setEntries(entries.filter((_, idx) => idx !== i)) }}
                  disabled={entries.length <= 1}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                  title="Remove swatch"
                  aria-label={`Remove ${entry.name || `swatch ${i + 1}`}`}
                >
                  <XIcon />
                </button>
              </div>
            ))}
            <button
              onClick={() => setEntries([...entries, { name: `Color${entries.length + 1}`, hex: '#888888' }])}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/20 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
            >
              <PlusIcon />
              Add Swatch
            </button>
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="Adobe Swatch Exchange Data" filename="palette.ase.txt" language="Text" code={output} />
      </div>
    </div>
  )
}

function PaletteImporter() {
  const [input, setInput] = useState('#ff0044\n#0044ff\n#00ff44')
  const [parsed, setParsed] = useState<string[]>([])
  const { addToast } = useToast()
  const copy = useCopy()

  const parseInput = useCallback(() => {
    const matches = input.match(/#[0-9a-fA-F]{6}\b/g) ?? []
    if (matches.length === 0) {
      setParsed([])
      addToast('No valid 6-digit HEX colors found', 'error')
      return
    }
    setParsed(matches.map(c => c.toLowerCase()))
    addToast(`Parsed ${matches.length} ${matches.length === 1 ? 'color' : 'colors'}`, 'success')
  }, [input, addToast])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Paste Palette" subtitle="Hex lists, CSS variables or JSON all work — colors are extracted automatically">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            rows={10}
            spellCheck={false}
            aria-label="Paste colors"
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 font-mono text-sm text-slate-900 dark:text-white resize-y focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
          />
          <Button onClick={parseInput} className="w-full mt-4" icon={<PlusIcon />}>
            Parse Colors
          </Button>
        </Panel>
      </div>
      <div className="lg:col-span-7 space-y-5">
        <Panel title="Parsed Colors" subtitle={parsed.length ? `${parsed.length} ${parsed.length === 1 ? 'color' : 'colors'} found` : 'Paste and parse a palette to see swatches'}>
          {parsed.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {parsed.map((c, i) => (
                <button
                  key={`${c}-${i}`}
                  onClick={() => copy(c, 'HEX')}
                  title={`Copy ${c}`}
                  className="group text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  <span className="block h-16 w-full rounded-lg border border-black/10 dark:border-white/10 shadow-inner" style={{ backgroundColor: c }} />
                  <span className="mt-2 flex items-center justify-between gap-2 px-0.5">
                    <span className="font-mono text-xs text-slate-700 dark:text-slate-200">{c}</span>
                    <span className="text-[10px] font-medium text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/60 dark:bg-slate-800/30 px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No colors parsed yet</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Paste your palette on the left and click “Parse Colors”.</p>
            </div>
          )}
        </Panel>
        {parsed.length > 0 && (
          <CodePanel title="Parsed HEX List" filename="palette.txt" language="Text" code={parsed.join('\n')} />
        )}
      </div>
    </div>
  )
}

function JsonPaletteGenerator() {
  const [entries, setEntries] = useState<PaletteEntry[]>([
    { name: 'primary', hex: '#ff0044' },
    { name: 'secondary', hex: '#0044ff' },
    { name: 'accent', hex: '#00ff44' },
  ])

  const output = useMemo(() => {
    if (entries.length === 0) return ''
    const obj: Record<string, string> = {}
    entries.forEach(e => { obj[e.name] = e.hex })
    return JSON.stringify(obj, null, 2)
  }, [entries])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5">
        <Panel title="Palette Colors" subtitle="Names become JSON keys and colors become values">
          <EntryEditor entries={entries} onChange={setEntries} addLabel="Add Color" namePrefix="color" />
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <CodePanel title="JSON Palette" filename="palette.json" language="JSON" code={output} />
      </div>
    </div>
  )
}

function ColorPlayground() {
  const [colors, setColors] = useState<string[]>(['#ff0044', '#0044ff', '#00ff44'])
  const [view, setView] = useState<'grid' | 'stripes' | 'gradient'>('grid')
  const copy = useCopy()

  const updateColor = (index: number, hex: string) => {
    setColors(prev => prev.map((c, i) => (i === index ? hex : c)))
  }

  const addColor = () => {
    if (colors.length < 8) setColors(prev => [...prev, '#888888'])
  }

  const removeColor = (index: number) => {
    if (colors.length > 2) setColors(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-5 space-y-5">
        <Panel title="Playground Colors" subtitle="Add up to 8 colors and edit them live">
          <div className="space-y-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2">
                <ColorPickerField value={c} onChange={hex => updateColor(i, hex)} ariaLabel={`Playground color ${i + 1}`} />
                <button
                  onClick={() => removeColor(i)}
                  disabled={colors.length <= 2}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                  title="Remove color"
                  aria-label={`Remove color ${i + 1}`}
                >
                  <XIcon />
                </button>
              </div>
            ))}
            <button
              onClick={addColor}
              disabled={colors.length >= 8}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/20 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <PlusIcon />
              Add Color
            </button>
          </div>
        </Panel>
        <Panel title="Preview Mode">
          <div className="grid grid-cols-3 gap-2">
            {(['grid', 'stripes', 'gradient'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg capitalize border transition-all cursor-pointer ${
                  view === v
                    ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-7">
        <Panel
          title="Live Preview"
          subtitle={view === 'grid' ? 'Individual swatches' : view === 'stripes' ? 'Palette bar view' : 'Smooth gradient preview'}
          actions={
            <Button size="sm" variant="secondary" onClick={() => copy(colors.join(', '), 'Palette')} icon={<CopyIcon />}>
              Copy Palette
            </Button>
          }
        >
          {view === 'grid' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => copy(c, 'HEX')}
                  title={`Copy ${c}`}
                  className="group text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  <span className="block h-20 w-full rounded-lg border border-black/10 dark:border-white/10 shadow-inner" style={{ backgroundColor: c }} />
                  <span className="mt-2 flex items-center justify-between gap-2 px-0.5">
                    <span className="font-mono text-xs text-slate-700 dark:text-slate-200">{c}</span>
                    <span className="text-[10px] font-medium text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {view === 'stripes' && (
            <div className="flex h-64 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 shadow-inner">
              {colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => copy(c, 'HEX')}
                  title={`Copy ${c}`}
                  className="flex-1 min-w-0 transition-all duration-300 hover:flex-[2] cursor-pointer"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          )}

          {view === 'gradient' && (
            <div
              className="h-64 rounded-xl border border-black/10 dark:border-white/10 shadow-inner"
              style={{ background: `linear-gradient(90deg, ${colors.join(', ')})` }}
            />
          )}
        </Panel>
      </div>
    </div>
  )
}

export default function UtilityTool({ title, description, utilityType }: UtilityToolProps) {
  const pathname = usePathname()
  const toolId = pathname?.replace(/^\//, '')?.replace(/\/$/, '') || ''
  const content = useMemo(() => getToolContent(toolId), [toolId])

  const renderContent = () => {
    switch (utilityType) {
      case 'color-name':
        return <ColorNameFinder />
      case 'random':
        return <RandomColorGenerator />
      case 'similarity':
      case 'duplicate':
      case 'delta-e':
        return <ColorSimilarity />
      case 'design-tokens':
        return <DesignTokenGenerator />
      case 'flutter-theme':
        return <FlutterThemeGenerator />
      case 'react-theme':
        return <ReactThemeGenerator />
      case 'tailwind-theme':
        return <TailwindThemeGenerator />
      case 'css-variables':
        return <CssVariablesGenerator />
      case 'scss':
        return <ScssVariablesGenerator />
      case 'android-xml':
        return <AndroidXmlGenerator />
      case 'swift-assets':
        return <SwiftAssetsGenerator />
      case 'figma':
        return <FigmaExport />
      case 'ase':
        return <AseExport />
      case 'importer':
        return <PaletteImporter />
      case 'json-palette':
      case 'exporter':
        return <JsonPaletteGenerator />
      case 'color-wheel':
        return <ColorWheel />
      case 'playground':
        return <ColorPlayground />
      default:
        return <ColorPlayground />
    }
  }

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <UtilityHeader title={title} description={description} utilityType={utilityType} />
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-cyan-100 dark:border-cyan-900/40 bg-cyan-50/60 dark:bg-cyan-500/5 px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <svg className="w-4 h-4 shrink-0 mt-0.5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{utilitySubtitle[utilityType]}</span>
        </div>
        {renderContent()}
      </div>
    </ToolContent>
  )
}
