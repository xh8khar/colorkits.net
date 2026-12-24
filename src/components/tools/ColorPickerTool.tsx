'use client'

import { useState, useRef, useCallback, useMemo } from 'react'
import ToolContent from './ToolContent'
import { getToolContent } from '@/lib/toolContent'
import { usePathname } from 'next/navigation'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import {
  hsvToRgbValues,
  rgbToHsvValues,
  rgbToHexValues,
  hexToRgbValues,
  rgbToHslValues,
  rgbToCmykValues,
  hexToLab,
  hexToLch,
  hexToOklab,
  hexToOklch,
  hwbToHex,
  labToHex,
  lchToHex,
  oklabToHex,
  oklchToHex,
  randomColor,
  parseColor,
} from '@/lib/converters'

interface ColorPickerToolProps {
  title: string
  description: string
  mode?:
    | 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk'
    | 'lab' | 'lch' | 'oklab' | 'oklch' | 'hwb'
    | 'rgba' | 'hsla' | 'alpha'
    | 'gradient' | 'multi' | 'image'
    | 'website' | 'transparent' | 'random'
    | 'browser' | 'pixel' | 'magnifier'
  showAlpha?: boolean
}

type ColorFormat = NonNullable<ColorPickerToolProps['mode']>

const HUE_COLORS = [
  { p: 0, c: '#ff0000' },
  { p: 17, c: '#ffff00' },
  { p: 33, c: '#00ff00' },
  { p: 50, c: '#00ffff' },
  { p: 67, c: '#0000ff' },
  { p: 83, c: '#ff00ff' },
  { p: 100, c: '#ff0000' },
]

function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max)
}

function luminance(r: number, g: number, b: number): number {
  const rs = r / 255, gs = g / 255, bs = b / 255
  const rl = rs <= 0.03928 ? rs / 12.92 : ((rs + 0.055) / 1.055) ** 2.4
  const gl = gs <= 0.03928 ? gs / 12.92 : ((gs + 0.055) / 1.055) ** 2.4
  const bl = bs <= 0.03928 ? bs / 12.92 : ((bs + 0.055) / 1.055) ** 2.4
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl
}

function rgbToHwbValues(r: number, g: number, b: number): [number, number, number] {
  const [h] = rgbToHsvValues(r, g, b)
  const w = Math.min(r, g, b) / 255 * 100
  const bl = (255 - Math.max(r, g, b)) / 255 * 100
  return [h, w, bl]
}

function formatColor(r: number, g: number, b: number, a: number, mode: ColorFormat): string {
  switch (mode) {
    case 'hex': return rgbToHexValues(r, g, b)
    case 'rgb': return `rgb(${r}, ${g}, ${b})`
    case 'rgba': return `rgba(${r}, ${g}, ${b}, ${a.toFixed(4).replace(/\.?0+$/, '')})`
    case 'hsl': {
      const [h, s, l] = rgbToHslValues(r, g, b)
      return `hsl(${h.toFixed(1)}, ${s.toFixed(1)}%, ${l.toFixed(1)}%)`
    }
    case 'hsla': {
      const [h, s, l] = rgbToHslValues(r, g, b)
      return `hsla(${h.toFixed(1)}, ${s.toFixed(1)}%, ${l.toFixed(1)}%, ${a.toFixed(4).replace(/\.?0+$/, '')})`
    }
    case 'hsv': {
      const [h, s, v] = rgbToHsvValues(r, g, b)
      return `hsv(${h.toFixed(1)}, ${s.toFixed(1)}%, ${v.toFixed(1)}%)`
    }
    case 'cmyk': {
      const [c, m, y, k] = rgbToCmykValues(r, g, b)
      return `cmyk(${c.toFixed(1)}%, ${m.toFixed(1)}%, ${y.toFixed(1)}%, ${k.toFixed(1)}%)`
    }
    case 'hwb': {
      const [h, w, bl] = rgbToHwbValues(r, g, b)
      return `hwb(${h.toFixed(1)}, ${w.toFixed(1)}%, ${bl.toFixed(1)}%)`
    }
    case 'lab': return hexToLab(rgbToHexValues(r, g, b))
    case 'lch': return hexToLch(rgbToHexValues(r, g, b))
    case 'oklab': return hexToOklab(rgbToHexValues(r, g, b))
    case 'oklch': return hexToOklch(rgbToHexValues(r, g, b))
    default: return rgbToHexValues(r, g, b)
  }
}

function tryParseColor(value: string, mode: ColorFormat): { r: number; g: number; b: number; a: number } | null {
  const parsed = parseColor(value)
  if (parsed) return parsed
  try {
    const converters: Record<string, (s: string) => string> = {
      hwb: hwbToHex,
      lab: labToHex,
      lch: lchToHex,
      oklab: oklabToHex,
      oklch: oklchToHex,
    }
    if (converters[mode]) {
      const hex = converters[mode](value)
      const [r, g, b] = hexToRgbValues(hex)
      return { r, g, b, a: 1 }
    }
  } catch {}
  try {
    const hex = value.startsWith('#') ? value : `#${value}`
    const [r, g, b] = hexToRgbValues(hex)
    return { r, g, b, a: 1 }
  } catch {}
  return null
}

export default function ColorPickerTool({
  title,
  description,
  mode = 'hex',
  showAlpha: showAlphaProp = false,
}: ColorPickerToolProps) {
  const { addToast } = useToast()
  const [hue, setHue] = useState(320)
  const [sat, setSat] = useState(80)
  const [val, setVal] = useState(90)
  const [alpha, setAlpha] = useState(1)
  const [primaryDraft, setPrimaryDraft] = useState<string | null>(null)
  const [gradientStops, setGradientStops] = useState<string[]>(['#ff0000', '#0000ff'])
  const [multiColors, setMultiColors] = useState<string[]>([])
  const [imageSrc, setImageSrc] = useState<string | null>(null)

  const isAlpha = showAlphaProp || mode === 'rgba' || mode === 'hsla' || mode === 'alpha' || mode === 'transparent'
  const showAlphaControl = isAlpha

  const pathname = usePathname()
  const toolId = pathname?.replace(/^\//, '')?.replace(/\/$/, '') || ''
  const content = useMemo(() => getToolContent(toolId), [toolId])

  const panelRef = useRef<HTMLDivElement>(null)
  const hueRef = useRef<HTMLDivElement>(null)
  const alphaRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const imageElRef = useRef<HTMLImageElement>(null)
  const draggingRef = useRef<'none' | 'panel' | 'hue' | 'alpha'>('none')

  const rgb = hsvToRgbValues(hue, sat, val)
  const r = rgb[0]
  const g = rgb[1]
  const b = rgb[2]
  const hex = rgbToHexValues(r, g, b)
  const [hslH, hslS, hslL] = rgbToHslValues(r, g, b)
  const [c, m, y, k] = rgbToCmykValues(r, g, b)
  const [hwH, hwW, hwB] = rgbToHwbValues(r, g, b)

  const isLight = luminance(r, g, b) > 0.5

  const primaryLabel = useMemo(() => mode.toUpperCase(), [mode])

  const formattedPrimary = useMemo(() => formatColor(r, g, b, alpha, mode), [r, g, b, alpha, mode])
  const primaryInput = primaryDraft ?? formattedPrimary

  const formatStrings = useMemo(() => ({
    hex: rgbToHexValues(r, g, b),
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${hslH.toFixed(1)}, ${hslS.toFixed(1)}%, ${hslL.toFixed(1)}%)`,
    hsv: `hsv(${hue.toFixed(1)}, ${sat.toFixed(1)}%, ${val.toFixed(1)}%)`,
    cmyk: `cmyk(${c.toFixed(1)}%, ${m.toFixed(1)}%, ${y.toFixed(1)}%, ${k.toFixed(1)}%)`,
    hwb: `hwb(${hwH.toFixed(1)}, ${hwW.toFixed(1)}%, ${hwB.toFixed(1)}%)`,
    lab: hexToLab(hex),
    lch: hexToLch(hex),
    oklab: hexToOklab(hex),
    oklch: hexToOklch(hex),
  }), [r, g, b, hslH, hslS, hslL, hue, sat, val, c, m, y, k, hwH, hwW, hwB, hex])

  const updateFromColor = useCallback((nr: number, ng: number, nb: number, na: number = alpha) => {
    const [nh, ns, nv] = rgbToHsvValues(nr, ng, nb)
    setHue(nh)
    setSat(ns)
    setVal(nv)
    setAlpha(na)
  }, [alpha])

  const handleCopy = useCallback(async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text)
      addToast(`${label || text} copied`, 'success')
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])

  const handlePrimaryInputChange = useCallback((value: string) => {
    setPrimaryDraft(value)
    const parsed = tryParseColor(value, mode)
    if (parsed) {
      const [nh, ns, nv] = rgbToHsvValues(parsed.r, parsed.g, parsed.b)
      setHue(nh)
      setSat(ns)
      setVal(nv)
      if (parsed.a !== undefined) setAlpha(parsed.a)
    }
  }, [mode])

  const handlePanelPointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault()
    draggingRef.current = 'panel'
    setPrimaryDraft(null)
    const panel = panelRef.current
    if (!panel) return
    panel.setPointerCapture(e.pointerId)

    const rect = panel.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width * 100, 0, 100)
    const y = clamp((e.clientY - rect.top) / rect.height * 100, 0, 100)
    setSat(x)
    setVal(100 - y)
  }, [])

  const handlePanelPointerMove = useCallback((e: React.PointerEvent) => {
    if (draggingRef.current !== 'panel') return
    const panel = panelRef.current
    if (!panel) return

    const rect = panel.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width * 100, 0, 100)
    const y = clamp((e.clientY - rect.top) / rect.height * 100, 0, 100)
    setSat(x)
    setVal(100 - y)
  }, [])

  const handlePanelPointerUp = useCallback(() => {
    draggingRef.current = 'none'
  }, [])

  const handleHuePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault()
    draggingRef.current = 'hue'
    setPrimaryDraft(null)
    const el = hueRef.current
    if (!el) return
    el.setPointerCapture(e.pointerId)

    const rect = el.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width * 360, 0, 360)
    setHue(x)
  }, [])

  const handleHuePointerMove = useCallback((e: React.PointerEvent) => {
    if (draggingRef.current !== 'hue') return
    const el = hueRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width * 360, 0, 360)
    setHue(x)
  }, [])

  const handleHuePointerUp = useCallback(() => {
    draggingRef.current = 'none'
  }, [])

  const handleAlphaPointerDown = useCallback((e: React.PointerEvent) => {
    if (!showAlphaControl) return
    e.preventDefault()
    draggingRef.current = 'alpha'
    setPrimaryDraft(null)
    const el = alphaRef.current
    if (!el) return
    el.setPointerCapture(e.pointerId)

    const rect = el.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width, 0, 1)
    setAlpha(x)
  }, [showAlphaControl])

  const handleAlphaPointerMove = useCallback((e: React.PointerEvent) => {
    if (draggingRef.current !== 'alpha') return
    const el = alphaRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = clamp((e.clientX - rect.left) / rect.width, 0, 1)
    setAlpha(x)
  }, [])

  const handleAlphaPointerUp = useCallback(() => {
    draggingRef.current = 'none'
  }, [])

  const handleRandomize = useCallback(() => {
    const newHex = randomColor()
    const [nr, ng, nb] = hexToRgbValues(newHex)
    updateFromColor(nr, ng, nb)
    addToast('Random color generated', 'info')
  }, [updateFromColor, addToast])

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImageSrc(ev.target?.result as string)
      addToast('Image loaded. Click the image to pick any pixel color.', 'success')
    }
    reader.readAsDataURL(file)
  }, [addToast])

  const handleImagePick = useCallback((e: React.MouseEvent<HTMLImageElement>) => {
    const img = imageElRef.current
    if (!img || !img.naturalWidth) return
    const rect = img.getBoundingClientRect()
    const x = clamp(Math.floor((e.clientX - rect.left) / rect.width * img.naturalWidth), 0, img.naturalWidth - 1)
    const y = clamp(Math.floor((e.clientY - rect.top) / rect.height * img.naturalHeight), 0, img.naturalHeight - 1)
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.drawImage(img, 0, 0)
    const [pr, pg, pb, pa] = ctx.getImageData(x, y, 1, 1).data
    updateFromColor(pr, pg, pb, pa / 255)
    addToast(`Picked rgb(${pr}, ${pg}, ${pb}) at ${x}, ${y}`, 'success')
  }, [updateFromColor, addToast])

  const addGradientStop = useCallback(() => {
    if (gradientStops.length >= 8) {
      addToast('Maximum 8 gradient stops', 'error')
      return
    }
    setGradientStops(prev => [...prev, '#888888'])
  }, [gradientStops.length, addToast])

  const updateGradientStop = useCallback((index: number, color: string) => {
    setGradientStops(prev => prev.map((c, i) => i === index ? color : c))
  }, [])

  const removeGradientStop = useCallback((index: number) => {
    if (gradientStops.length <= 2) {
      addToast('Minimum 2 gradient stops', 'error')
      return
    }
    setGradientStops(prev => prev.filter((_, i) => i !== index))
  }, [gradientStops.length, addToast])

  const addMultiColor = useCallback(() => {
    if (multiColors.length >= 12) {
      addToast('Maximum 12 colors', 'error')
      return
    }
    setMultiColors(prev => [...prev, hex])
  }, [multiColors.length, hex, addToast])

  const removeMultiColor = useCallback((index: number) => {
    setMultiColors(prev => prev.filter((_, i) => i !== index))
  }, [])

  const hueSliderBg = `linear-gradient(to right, ${HUE_COLORS.map(hc => `${hc.c} ${hc.p}%`).join(', ')})`

  const panelBg = `
    linear-gradient(to top, #000, transparent),
    linear-gradient(to right, #fff, transparent),
    hsl(${hue}, 100%, 50%)
  `

  const cursorX = sat
  const cursorY = 100 - val

  const alphaBg = `
    linear-gradient(45deg, #ccc 25%, transparent 25%),
    linear-gradient(-45deg, #ccc 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #ccc 75%),
    linear-gradient(-45deg, transparent 75%, #ccc 75%)
  `

  const alphaGradientBg = `linear-gradient(to right, transparent, ${hex})`

  const allFormatEntries = [
    { key: 'hex', label: 'HEX' },
    { key: 'rgb', label: 'RGB' },
    { key: 'hsl', label: 'HSL' },
    { key: 'hsv', label: 'HSV' },
    { key: 'cmyk', label: 'CMYK' },
    { key: 'hwb', label: 'HWB' },
    { key: 'lab', label: 'LAB' },
    { key: 'lch', label: 'LCH' },
    { key: 'oklab', label: 'OKLAB' },
    { key: 'oklch', label: 'OKLCH' },
  ] as const

  const modeNotes: Record<string, string> = {
    pixel: 'Pixel-level picking works directly on this preview; for live on-page pixels use the browser picker above.',
    magnifier: 'Use the interactive panel below for precise selection, or open the native browser picker for screen sampling.',
    website: 'Pick any color on this page with the interactive panel, or sample live websites using the browser picker.',
  }

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-10 animate-fade-in">
        {/* Header */}
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              Color Picker
            </span>
            <h1 className="mt-3 heading-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">{title}</h1>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-slate-600 dark:text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live preview
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-slate-600 dark:text-slate-300">{primaryLabel} output</span>
            <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-slate-600 dark:text-slate-300">10 color formats</span>
          </div>
        </div>

        {/* Main workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
          {/* Picker card */}
          <section className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Interactive Color Picker</span>
                <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">Drag to pick</span>
              </div>
              <button
                onClick={handleRandomize}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Random
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-5 flex-1 flex flex-col">
              <div
                ref={panelRef}
                onPointerDown={handlePanelPointerDown}
                onPointerMove={handlePanelPointerMove}
                onPointerUp={handlePanelPointerUp}
                onPointerCancel={handlePanelPointerUp}
                role="slider"
                aria-label="Saturation and brightness"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(sat)}
                aria-valuetext={`Saturation ${Math.round(sat)}%, brightness ${Math.round(val)}%`}
                tabIndex={0}
                onKeyDown={e => {
                  const step = e.shiftKey ? 10 : 2
                  if (e.key === 'ArrowLeft') { e.preventDefault(); setSat(v => Math.max(0, v - step)) }
                  else if (e.key === 'ArrowRight') { e.preventDefault(); setSat(v => Math.min(100, v + step)) }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); setVal(v => Math.min(100, v + step)) }
                  else if (e.key === 'ArrowDown') { e.preventDefault(); setVal(v => Math.max(0, v - step)) }
                }}
                className="relative w-full aspect-[16/10] min-h-[220px] rounded-xl cursor-crosshair select-none touch-none overflow-hidden border border-black/10 dark:border-white/10 shadow-inner"
                style={{
                  background: panelBg,
                  backgroundBlendMode: 'overlay, overlay, normal',
                }}
              >
                <div
                  className="absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg pointer-events-none ring-1 ring-black/20"
                  style={{
                    left: `${cursorX}%`,
                    top: `${cursorY}%`,
                    background: hex,
                  }}
                />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hue</label>
                    <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{Math.round(hue)}°</span>
                  </div>
                  <div
                    ref={hueRef}
                    onPointerDown={handleHuePointerDown}
                    onPointerMove={handleHuePointerMove}
                    onPointerUp={handleHuePointerUp}
                    onPointerCancel={handleHuePointerUp}
                    role="slider"
                    aria-label="Hue"
                    aria-valuemin={0}
                    aria-valuemax={360}
                    aria-valuenow={Math.round(hue)}
                    aria-valuetext={`${Math.round(hue)} degrees`}
                    tabIndex={0}
                    onKeyDown={e => {
                      const step = e.shiftKey ? 10 : 1
                      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setHue(v => (v - step + 360) % 360) }
                      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setHue(v => (v + step) % 360) }
                      else if (e.key === 'Home') { e.preventDefault(); setHue(0) }
                      else if (e.key === 'End') { e.preventDefault(); setHue(360) }
                    }}
                    className="relative w-full h-6 rounded-full cursor-pointer select-none touch-none ring-1 ring-black/10 dark:ring-white/10"
                    style={{ background: hueSliderBg }}
                  >
                    <div
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md pointer-events-none bg-white"
                      style={{ left: `${(hue / 360) * 100}%` }}
                    />
                  </div>
                </div>

                {showAlphaControl && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Alpha / Opacity</label>
                      <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{Math.round(alpha * 100)}%</span>
                    </div>
                    <div
                      ref={alphaRef}
                      onPointerDown={handleAlphaPointerDown}
                      onPointerMove={handleAlphaPointerMove}
                      onPointerUp={handleAlphaPointerUp}
                      onPointerCancel={handleAlphaPointerUp}
                      role="slider"
                      aria-label="Alpha"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(alpha * 100)}
                      aria-valuetext={`${Math.round(alpha * 100)} percent opacity`}
                      tabIndex={0}
                      onKeyDown={e => {
                        const step = e.shiftKey ? 0.1 : 0.02
                        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setAlpha(v => Math.max(0, Math.round((v - step) * 100) / 100)) }
                        else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setAlpha(v => Math.min(1, Math.round((v + step) * 100) / 100)) }
                        else if (e.key === 'Home') { e.preventDefault(); setAlpha(0) }
                        else if (e.key === 'End') { e.preventDefault(); setAlpha(1) }
                      }}
                      className="relative w-full h-6 rounded-full cursor-pointer select-none touch-none overflow-hidden ring-1 ring-black/10 dark:ring-white/10"
                      style={{
                        background: `${alphaBg}, ${alphaGradientBg}`,
                        backgroundSize: '16px 16px, 100% 100%',
                        backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px, 0 0',
                      }}
                    >
                      <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md pointer-events-none bg-white"
                        style={{ left: `${alpha * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-lg border border-black/10 dark:border-white/10 shadow-inner" style={{ backgroundColor: hex, opacity: alpha }} />
                    <div className="flex-1 min-w-0">
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">{primaryLabel} Value</label>
                      <input
                        type="text"
                        value={primaryInput}
                        onChange={e => handlePrimaryInputChange(e.target.value)}
                        onBlur={() => setPrimaryDraft(null)}
                        aria-label={`${primaryLabel} value`}
                        spellCheck={false}
                        className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-[var(--border)] bg-[var(--surface)] text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition"
                      />
                    </div>
                    <button
                      onClick={() => handleCopy(primaryInput, primaryLabel)}
                      className="self-end mb-0.5 p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-slate-500 hover:text-rose-500 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                      title={`Copy ${primaryLabel}`}
                      aria-label={`Copy ${primaryLabel}`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Preview + actions card */}
          <section className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Live Preview</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1 w-1 rounded-full bg-emerald-500" /> Live
              </span>
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col gap-4">
              <div className="relative w-full h-48 sm:h-52 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 shadow-inner">
                <div
                  className="absolute inset-0"
                  style={{
                    background: alphaBg,
                    backgroundSize: '16px 16px',
                    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                  }}
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-1 transition-colors"
                  style={{ backgroundColor: hex, opacity: showAlphaControl ? alpha : 1 }}
                >
                  <span
                    className={`text-3xl font-mono font-bold tracking-wider ${isLight && alpha > 0.5 ? 'text-black/70' : 'text-white/90'}`}
                    style={{ textShadow: isLight ? 'none' : '0 2px 8px rgba(0,0,0,0.45)' }}
                  >
                    {hex}
                  </span>
                  <span className={`text-xs font-mono ${isLight && alpha > 0.5 ? 'text-black/60' : 'text-white/75'}`}>
                    rgb({r}, {g}, {b})
                  </span>
                </div>
                {showAlphaControl && (
                  <span className="absolute top-3 right-3 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-mono font-semibold text-white backdrop-blur-sm">
                    alpha {alpha.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => handleCopy(hex, 'HEX')}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  }
                >
                  Copy HEX
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full"
                  onClick={() => handleCopy(formatStrings.rgb, 'RGB')}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  }
                >
                  Copy RGB
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full"
                  onClick={handleRandomize}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  }
                >
                  Random Color
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    const picker = document.createElement('input')
                    picker.type = 'color'
                    picker.value = hex
                    picker.addEventListener('input', (e) => {
                      const next = (e.target as HTMLInputElement).value
                      const [nr, ng, nb] = hexToRgbValues(next)
                      updateFromColor(nr, ng, nb)
                    })
                    picker.click()
                  }}
                  icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  }
                >
                  Browser Picker
                </Button>
              </div>

              {mode === 'image' && (
                <>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full"
                    onClick={() => fileRef.current?.click()}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    }
                  >
                    Upload Image
                  </Button>
                </>
              )}

              {modeNotes[mode] && (
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-3">
                  {modeNotes[mode]}
                </p>
              )}

              <div className="mt-auto grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleCopy(formatStrings.hex, 'HEX')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/60 px-2.5 py-2 text-left hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">HEX</span>
                  <span className="block mt-0.5 truncate font-mono text-[11px] text-slate-700 dark:text-slate-200">{formatStrings.hex}</span>
                </button>
                <button
                  onClick={() => handleCopy(formatStrings.hsl, 'HSL')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/60 px-2.5 py-2 text-left hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">HSL</span>
                  <span className="block mt-0.5 truncate font-mono text-[11px] text-slate-700 dark:text-slate-200">{formatStrings.hsl}</span>
                </button>
                <button
                  onClick={() => handleCopy(formatStrings.cmyk, 'CMYK')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/60 px-2.5 py-2 text-left hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">CMYK</span>
                  <span className="block mt-0.5 truncate font-mono text-[11px] text-slate-700 dark:text-slate-200">{formatStrings.cmyk}</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Image picker source */}
        {mode === 'image' && (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Image Color Picker</h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Upload an image, then click any pixel to pick its color.</p>
              </div>
              {imageSrc && (
                <button
                  onClick={() => { setImageSrc(null); if (fileRef.current) fileRef.current.value = '' }}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                >
                  Remove image
                </button>
              )}
            </div>
            <div className="p-4">
              {imageSrc ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={imageElRef}
                    src={imageSrc}
                    alt="Uploaded source for color picking"
                    onClick={handleImagePick}
                    className="max-h-[420px] max-w-full w-auto rounded-lg cursor-crosshair select-none"
                  />
                </div>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/50 px-6 py-12 text-center hover:border-rose-400 dark:hover:border-rose-600 hover:bg-rose-50/40 dark:hover:bg-rose-500/5 transition-colors cursor-pointer group"
                >
                  <svg className="w-10 h-10 mx-auto mb-3 text-slate-500 dark:text-slate-400 group-hover:text-rose-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Click to upload an image</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">PNG, JPG, WebP or GIF — processed entirely in your browser</p>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Gradient or multi-color builder */}
        {(mode === 'gradient' || mode === 'multi') && (
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">{mode === 'gradient' ? 'Gradient Builder' : 'Multi-Color Palette'}</h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {mode === 'gradient' ? `${gradientStops.length} stops · add up to 8` : `${multiColors.length} saved colors · add up to 12`}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={mode === 'gradient' ? addGradientStop : addMultiColor}
                icon={
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                }
              >
                Add {mode === 'gradient' ? 'Stop' : 'Current Color'}
              </Button>
            </div>

            <div className="p-4 sm:p-5">
              {mode === 'gradient' && (
                <div className="space-y-4">
                  <div
                    className="w-full h-20 rounded-xl border border-black/10 dark:border-white/10 shadow-inner"
                    style={{ background: `linear-gradient(90deg, ${gradientStops.join(', ')})` }}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {gradientStops.map((stop, i) => (
                      <div key={i} className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-2.5">
                        <input
                          type="color"
                          value={stop}
                          onChange={e => updateGradientStop(i, e.target.value)}
                          aria-label={`Gradient stop ${i + 1} color`}
                          className="w-10 h-10 rounded-lg border border-[var(--border-strong)] cursor-pointer bg-transparent shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stop {i + 1}</span>
                          <input
                            type="text"
                            value={stop}
                            onChange={e => updateGradientStop(i, e.target.value)}
                            aria-label={`Gradient stop ${i + 1} value`}
                            spellCheck={false}
                            className="mt-0.5 w-full px-2 py-1 text-xs font-mono rounded-md border border-[var(--border)] bg-[var(--surface)] text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500"
                          />
                        </div>
                        <button
                          onClick={() => removeGradientStop(i)}
                          disabled={gradientStops.length <= 2}
                          className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                          title="Remove stop"
                          aria-label={`Remove gradient stop ${i + 1}`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(`linear-gradient(90deg, ${gradientStops.join(', ')})`, 'Gradient CSS')}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    }
                  >
                    Copy Gradient CSS
                  </Button>
                </div>
              )}

              {mode === 'multi' && (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                  {multiColors.map((colorValue, i) => (
                    <div key={i} className="group relative">
                      <button
                        onClick={() => {
                          const [nr, ng, nb] = hexToRgbValues(colorValue)
                          updateFromColor(nr, ng, nb)
                        }}
                        title="Click to pick this color"
                        className="w-full aspect-square rounded-xl border border-black/10 dark:border-white/10 shadow-inner cursor-pointer"
                        style={{ backgroundColor: colorValue }}
                      />
                      <div className="flex items-center justify-between gap-1 mt-1.5">
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">{colorValue}</span>
                        <button
                          onClick={() => handleCopy(colorValue, `Color ${i + 1}`)}
                          className="text-slate-500 dark:text-slate-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0"
                          title={`Copy ${colorValue}`}
                          aria-label={`Copy ${colorValue}`}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                      </div>
                      <button
                        onClick={() => removeMultiColor(i)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity shadow-sm cursor-pointer"
                        title="Remove color"
                        aria-label={`Remove ${colorValue}`}
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  {multiColors.length === 0 && (
                    <div className="col-span-full rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/50 px-6 py-10 text-center">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No colors saved yet</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pick a color above, then click “Add Current Color” to build your palette.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Harmonies */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden mb-6">
          <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Color Harmonies</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Click a swatch to apply its hue to the picker — or copy its HEX value.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4">
            {[
              { label: 'Complementary', offset: 180 },
              { label: 'Triadic 1', offset: 120 },
              { label: 'Triadic 2', offset: 240 },
              { label: 'Analogous 1', offset: -30 },
              { label: 'Analogous 2', offset: 30 },
            ].map(harmony => {
              const newHue = ((hue + harmony.offset) % 360 + 360) % 360
              const [hr, hg, hb] = hsvToRgbValues(newHue, sat, val)
              const hHex = rgbToHexValues(hr, hg, hb)
              return (
                <div
                  key={harmony.label}
                  onClick={() => {
                    setHue(newHue)
                    addToast(`Applied ${harmony.label} hue`, 'info')
                  }}
                  className="group rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 overflow-hidden cursor-pointer hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm transition-all"
                >
                  <div className="h-20 sm:h-24 w-full border-b border-black/5 dark:border-white/10" style={{ backgroundColor: hHex }} />
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{harmony.label}</p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{hHex}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCopy(hHex, harmony.label)
                      }}
                      className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-rose-500 hover:bg-white dark:hover:bg-slate-900 transition-colors cursor-pointer shrink-0"
                      title={`Copy ${hHex}`}
                      aria-label={`Copy ${harmony.label} color`}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* All color values */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">All Color Values</h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Every representation updates live — click any card to copy its value.</p>
            </div>
            <button
              onClick={() => handleCopy(allFormatEntries.map(f => `${f.label}: ${formatStrings[f.key]}`).join('\n'), 'All formats')}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              Copy All
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2 p-4">
            {allFormatEntries.map(fmt => {
              const value = formatStrings[fmt.key]
              const isActive = fmt.key === mode
              return (
                <button
                  key={fmt.key}
                  onClick={() => handleCopy(value, fmt.label)}
                  title={`Copy ${fmt.label}: ${value}`}
                  className={`group text-left rounded-xl border px-3 py-2.5 transition-all cursor-pointer ${
                    isActive
                      ? 'border-rose-300 dark:border-rose-700 bg-rose-50/70 dark:bg-rose-500/10'
                      : 'border-[var(--border)] bg-[var(--bg-secondary)]/60 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${isActive ? 'text-rose-500 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>{fmt.label}</span>
                    <span className="text-[10px] font-medium text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">{isActive ? 'Active · Copy' : 'Copy'}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-slate-800 dark:text-slate-100 break-all">{value}</div>
                </button>
              )
            })}
          </div>
          <div className="px-4 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-3">
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Alpha</span>
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{Math.round(alpha * 100)}%</span>
              </div>
              {showAlphaControl ? (
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={alpha}
                  aria-label="Alpha channel percentage"
                  onChange={e => setAlpha(Number(e.target.value))}
                  className="flex-1 h-1.5 rounded-full appearance-none bg-[var(--bg-tertiary)] cursor-pointer accent-rose-500"
                />
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">Opaque (100%) — open an RGBA, HSLA, or Alpha picker to adjust transparency.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </ToolContent>
  )
}
