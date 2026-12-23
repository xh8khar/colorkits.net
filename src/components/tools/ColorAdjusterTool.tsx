'use client'

import { useState, useMemo, useCallback, type ReactNode } from 'react'
import ToolContent from './ToolContent'
import { getToolContent } from '@/lib/toolContent'
import { usePathname } from 'next/navigation'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { rgbToHexValues, rgbToHslValues, hslToRgbValues, mixColors } from '@/lib/converters'

type AdjustmentType = 'tint' | 'shade' | 'tone' | 'saturation' | 'brightness' | 'contrast' | 'hue-rotate' | 'vibrance' | 'gamma' | 'opacity' | 'alpha' | 'lighten' | 'darken' | 'desaturate' | 'invert' | 'grayscale' | 'sepia' | 'temperature' | 'mixer' | 'blend' | 'overlay' | 'multiply' | 'screen' | 'soft-light' | 'hard-light' | 'color-dodge' | 'burn' | 'harmonizer' | 'dynamic-theme' | 'equalizer'

interface ColorAdjusterToolProps {
  title: string
  description: string
  adjustmentType: AdjustmentType
}

type BlendMode = 'multiply' | 'screen' | 'overlay' | 'soft-light' | 'hard-light' | 'color-dodge' | 'burn'

const adjustmentLabels: Record<AdjustmentType, string> = {
  tint: 'Tint',
  shade: 'Shade',
  tone: 'Tone',
  saturation: 'Saturation',
  brightness: 'Brightness',
  contrast: 'Contrast',
  'hue-rotate': 'Hue Rotation',
  vibrance: 'Vibrance',
  gamma: 'Gamma',
  opacity: 'Opacity',
  alpha: 'Alpha',
  lighten: 'Lighten',
  darken: 'Darken',
  desaturate: 'Desaturate',
  invert: 'Invert',
  grayscale: 'Grayscale',
  sepia: 'Sepia',
  temperature: 'Temperature',
  mixer: 'Color Mixer',
  blend: 'Blend Mode',
  overlay: 'Overlay Blend',
  multiply: 'Multiply Blend',
  screen: 'Screen Blend',
  'soft-light': 'Soft Light Blend',
  'hard-light': 'Hard Light Blend',
  'color-dodge': 'Color Dodge Blend',
  burn: 'Color Burn Blend',
  harmonizer: 'Harmonizer',
  'dynamic-theme': 'Dynamic Theme',
  equalizer: 'Color Equalizer',
}

const blendModes: BlendMode[] = ['multiply', 'screen', 'overlay', 'soft-light', 'hard-light', 'color-dodge', 'burn']

const AMOUNT_TYPES: AdjustmentType[] = ['tint', 'shade', 'tone', 'lighten', 'darken', 'desaturate', 'grayscale', 'sepia', 'harmonizer', 'dynamic-theme']

const DEFAULT_BASE = '#f43f5e'
const DEFAULT_SECOND = '#3b82f6'

function parseHexStrict(hex: string): [number, number, number] {
  const h = hex.replace(/^#/, '')
  if (h.length === 3) return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16)]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

function clamp(v: number, min = 0, max = 255): number {
  return Math.min(max, Math.max(min, Math.round(v)))
}

function textColorFor(r: number, g: number, b: number): string {
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.5 ? '#0f172a' : '#ffffff'
}

function blendColors(c1: string, c2: string, mode: BlendMode): string {
  const [r1, g1, b1] = parseHexStrict(c1)
  const [r2, g2, b2] = parseHexStrict(c2)
  const nr = r1 / 255, ng = g1 / 255, nb = b1 / 255
  const mr = r2 / 255, mg = g2 / 255, mb = b2 / 255

  const blend = (a: number, b: number): number => {
    switch (mode) {
      case 'multiply': return a * b
      case 'screen': return 1 - (1 - a) * (1 - b)
      case 'overlay': return a < 0.5 ? 2 * a * b : 1 - 2 * (1 - a) * (1 - b)
      case 'soft-light': return (1 - 2 * b) * a * a + 2 * b * a
      case 'hard-light': return b < 0.5 ? 2 * a * b : 1 - 2 * (1 - a) * (1 - b)
      case 'color-dodge': return a === 1 ? 1 : Math.min(1, b / (1 - a))
      case 'burn': return a === 0 ? 0 : 1 - Math.min(1, (1 - b) / a)
    }
  }

  return rgbToHexValues(
    clamp(blend(nr, mr) * 255),
    clamp(blend(ng, mg) * 255),
    clamp(blend(nb, mb) * 255),
  )
}

export default function ColorAdjusterTool({ title, description, adjustmentType }: ColorAdjusterToolProps) {
  const { addToast } = useToast()

  const [baseColor, setBaseColor] = useState(DEFAULT_BASE)
  const [secondColor, setSecondColor] = useState(DEFAULT_SECOND)
  const [amount, setAmount] = useState(50)
  const [hueRotate, setHueRotate] = useState(0)
  const [saturationVal, setSaturationVal] = useState(0)
  const [brightnessVal, setBrightnessVal] = useState(0)
  const [contrastVal, setContrastVal] = useState(0)
  const [gammaVal, setGammaVal] = useState(1)
  const [opacityVal, setOpacityVal] = useState(100)
  const [vibranceVal, setVibranceVal] = useState(0)
  const [blendMode, setBlendMode] = useState<BlendMode>(() => (blendModes.includes(adjustmentType as BlendMode) ? (adjustmentType as BlendMode) : 'multiply'))
  const [mixRatio, setMixRatio] = useState(50)
  const [invertOn, setInvertOn] = useState(false)
  const [grayscaleOn, setGrayscaleOn] = useState(false)
  const [sepiaOn, setSepiaOn] = useState(false)
  const [tempVal, setTempVal] = useState(0)
  const [redEq, setRedEq] = useState(0)
  const [greenEq, setGreenEq] = useState(0)
  const [blueEq, setBlueEq] = useState(0)

  const adjustedColor = useMemo((): string => {
    try {
      const [r, g, b] = parseHexStrict(baseColor)

      switch (adjustmentType) {
        case 'tint': {
          const w = amount / 100
          return rgbToHexValues(clamp(r + (255 - r) * w), clamp(g + (255 - g) * w), clamp(b + (255 - b) * w))
        }
        case 'shade': {
          const w = amount / 100
          return rgbToHexValues(clamp(r * (1 - w)), clamp(g * (1 - w)), clamp(b * (1 - w)))
        }
        case 'tone': {
          const w = amount / 100
          const gray = Math.round(r * 0.299 + g * 0.587 + b * 0.114)
          return rgbToHexValues(clamp(r + (gray - r) * w), clamp(g + (gray - g) * w), clamp(b + (gray - b) * w))
        }
        case 'lighten': {
          const pct = amount / 100
          return rgbToHexValues(clamp(r + (255 - r) * pct), clamp(g + (255 - g) * pct), clamp(b + (255 - b) * pct))
        }
        case 'darken': {
          const pct = amount / 100
          return rgbToHexValues(clamp(r * (1 - pct)), clamp(g * (1 - pct)), clamp(b * (1 - pct)))
        }
        case 'saturation': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const newS = clamp(s + saturationVal, 0, 100)
          const [nr, ng, nb] = hslToRgbValues(h, newS, l)
          return rgbToHexValues(nr, ng, nb)
        }
        case 'brightness': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const newL = clamp(l + brightnessVal, 0, 100)
          const [nr, ng, nb] = hslToRgbValues(h, s, newL)
          return rgbToHexValues(nr, ng, nb)
        }
        case 'contrast': {
          const factor = (100 + contrastVal) / 100
          const mid = 128
          return rgbToHexValues(
            clamp((r - mid) * factor + mid),
            clamp((g - mid) * factor + mid),
            clamp((b - mid) * factor + mid),
          )
        }
        case 'hue-rotate': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const newH = ((h + hueRotate) % 360 + 360) % 360
          const [nr, ng, nb] = hslToRgbValues(newH, s, l)
          return rgbToHexValues(nr, ng, nb)
        }
        case 'vibrance': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const boost = vibranceVal / 100
          const newS = clamp(s * (1 + boost), 0, 100)
          const [nr, ng, nb] = hslToRgbValues(h, newS, l)
          return rgbToHexValues(nr, ng, nb)
        }
        case 'gamma': {
          const g = gammaVal
          const correct = (v: number) => 255 * Math.pow(v / 255, 1 / g)
          return rgbToHexValues(clamp(correct(r)), clamp(correct(g)), clamp(correct(b)))
        }
        case 'opacity':
        case 'alpha': {
          return baseColor
        }
        case 'desaturate': {
          const gray = Math.round(r * 0.299 + g * 0.587 + b * 0.114)
          const w = amount / 100
          return rgbToHexValues(clamp(r + (gray - r) * w), clamp(g + (gray - g) * w), clamp(b + (gray - b) * w))
        }
        case 'invert': {
          if (!invertOn) return baseColor
          return rgbToHexValues(255 - r, 255 - g, 255 - b)
        }
        case 'grayscale': {
          if (!grayscaleOn) return baseColor
          const w = amount / 100
          const gray = Math.round(r * 0.299 + g * 0.587 + b * 0.114)
          return rgbToHexValues(clamp(r + (gray - r) * w), clamp(g + (gray - g) * w), clamp(b + (gray - b) * w))
        }
        case 'sepia': {
          if (!sepiaOn) return baseColor
          const w = amount / 100
          const sr = clamp(r * (1 - w) + (r * 0.393 + g * 0.769 + b * 0.189) * w)
          const sg = clamp(g * (1 - w) + (r * 0.349 + g * 0.686 + b * 0.168) * w)
          const sb = clamp(b * (1 - w) + (r * 0.272 + g * 0.534 + b * 0.131) * w)
          return rgbToHexValues(sr, sg, sb)
        }
        case 'temperature': {
          const shift = tempVal / 100
          return rgbToHexValues(
            clamp(r + shift * 20),
            clamp(g),
            clamp(b - shift * 20),
          )
        }
        case 'mixer': {
          return mixColors(baseColor, secondColor, mixRatio)
        }
        case 'blend':
        case 'overlay':
        case 'multiply':
        case 'screen':
        case 'soft-light':
        case 'hard-light':
        case 'color-dodge':
        case 'burn': {
          return blendColors(baseColor, secondColor, blendMode)
        }
        case 'equalizer': {
          const adj = (channel: number, eq: number): number => {
            if (eq >= 0) return channel + (255 - channel) * (eq / 100)
            return channel * (1 + eq / 100)
          }
          return rgbToHexValues(clamp(adj(r, redEq)), clamp(adj(g, greenEq)), clamp(adj(b, blueEq)))
        }
        case 'harmonizer': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const targetHue = 0
          const diff = ((h - targetHue) % 360 + 360) % 360
          const shift = diff > 180 ? 360 - diff : -diff
          const newH = (((h + shift * (amount / 100)) % 360) + 360) % 360
          const [nr, ng, nb] = hslToRgbValues(newH, s, l)
          return rgbToHexValues(nr, ng, nb)
        }
        case 'dynamic-theme': {
          const [h, s, l] = rgbToHslValues(r, g, b)
          const darkL = Math.max(5, Math.min(25, l * 0.3))
          const lightL = Math.max(75, Math.min(95, l + (100 - l) * 0.7))
          const newL = amount > 50 ? lightL : darkL
          const [nr, ng, nb] = hslToRgbValues(h, s * 0.7, newL)
          return rgbToHexValues(nr, ng, nb)
        }
        default:
          return baseColor
      }
    } catch {
      return baseColor
    }
  }, [baseColor, secondColor, adjustmentType, amount, hueRotate, saturationVal, brightnessVal, contrastVal, gammaVal, vibranceVal, blendMode, mixRatio, invertOn, grayscaleOn, sepiaOn, tempVal, redEq, greenEq, blueEq])

  const isOpacityType = adjustmentType === 'opacity' || adjustmentType === 'alpha'
  const isBlendType = adjustmentType === 'mixer' || adjustmentType === 'blend' || adjustmentType === 'overlay' || adjustmentType === 'multiply' || adjustmentType === 'screen' || adjustmentType === 'soft-light' || adjustmentType === 'hard-light' || adjustmentType === 'color-dodge' || adjustmentType === 'burn'
  const isAmountType = AMOUNT_TYPES.includes(adjustmentType)

  const [baseR, baseG, baseB] = useMemo(() => parseHexStrict(baseColor), [baseColor])
  const [adjR, adjG, adjB] = useMemo(() => parseHexStrict(adjustedColor), [adjustedColor])
  const adjustedAlpha = isOpacityType ? Math.min(100, Math.max(0, opacityVal)) / 100 : 1

  const baseRgba = `rgb(${baseR}, ${baseG}, ${baseB})`
  const adjustedRgb = `rgb(${adjR}, ${adjG}, ${adjB})`
  const adjustedRgba = `rgba(${adjR}, ${adjG}, ${adjB}, ${Number(adjustedAlpha.toFixed(2))})`
  const adjustedHsl = useMemo(() => {
    const [h, s, l] = rgbToHslValues(adjR, adjG, adjB)
    return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`
  }, [adjR, adjG, adjB])

  const baseText = textColorFor(baseR, baseG, baseB)
  const adjustedText = textColorFor(adjR, adjG, adjB)

  const outputEntries = useMemo(() => [
    { label: 'HEX', value: adjustedColor.toUpperCase() },
    { label: 'RGB', value: adjustedRgb },
    { label: 'HSL', value: adjustedHsl },
    { label: 'RGBA', value: adjustedRgba },
  ], [adjustedColor, adjustedRgb, adjustedHsl, adjustedRgba])

  const primaryOutput = isOpacityType ? adjustedRgba : adjustedColor.toUpperCase()

  const copy = useCallback(async (text: string, label = 'Value') => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      addToast(`${label} copied to clipboard`, 'success')
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])

  const handleRandomColor = useCallback(() => {
    const hex = `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`
    setBaseColor(hex)
    addToast('Random color generated', 'info')
  }, [addToast])

  const handleReset = useCallback(() => {
    setAmount(50)
    setHueRotate(0)
    setSaturationVal(0)
    setBrightnessVal(0)
    setContrastVal(0)
    setGammaVal(1)
    setOpacityVal(100)
    setVibranceVal(0)
    setBlendMode(blendModes.includes(adjustmentType as BlendMode) ? (adjustmentType as BlendMode) : 'multiply')
    setMixRatio(50)
    setInvertOn(false)
    setGrayscaleOn(false)
    setSepiaOn(false)
    setTempVal(0)
    setRedEq(0)
    setGreenEq(0)
    setBlueEq(0)
    addToast('Adjustment reset', 'info')
  }, [adjustmentType, addToast])

  const pathname = usePathname()
  const toolId = pathname?.replace(/^\//, '')?.replace(/\/$/, '') || ''
  const content = useMemo(() => getToolContent(toolId), [toolId])

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-400">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              Adjustments · {adjustmentLabels[adjustmentType]}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <Panel
              title="Color Input"
              subtitle="Pick a base color to adjust"
              actions={
                <button
                  onClick={handleRandomColor}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Random
                </button>
              }
            >
              <div className="space-y-4">
                <ColorField label="Base color" value={baseColor} onChange={setBaseColor} />
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    <span className="text-slate-400 dark:text-slate-500">RGB</span> {baseR}, {baseG}, {baseB}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    <span className="text-slate-400 dark:text-slate-500">HSL</span> {(() => {
                      const [h, s, l] = rgbToHslValues(baseR, baseG, baseB)
                      return `${Math.round(h)}°, ${Math.round(s)}%, ${Math.round(l)}%`
                    })()}
                  </span>
                </div>

                {isBlendType && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
                    <ColorField label={adjustmentType === 'mixer' ? 'Color 2 (blend target)' : 'Color 2 (blend color)'} value={secondColor} onChange={setSecondColor} />
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden flex">
                        <span className="flex-1" style={{ backgroundColor: baseColor }} />
                        <span className="flex-1" style={{ backgroundColor: secondColor }} />
                        <span className="flex-1" style={{ backgroundColor: adjustedColor }} />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 shrink-0">Mix → Result</span>
                    </div>
                  </div>
                )}
              </div>
            </Panel>

            <Panel
              title="Adjustment"
              subtitle="Drag a control to see the change instantly"
              actions={
                <button
                  onClick={handleReset}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Reset
                </button>
              }
            >
              <div className="space-y-4">
                {isAmountType && (
                  <>
                    <SliderControl label={amountLabel(adjustmentType)} value={amount} onChange={setAmount} min={0} max={100} suffix="%" leftLabel={amountLeftLabel(adjustmentType)} rightLabel={amountRightLabel(adjustmentType)} />
                    <div className="flex flex-wrap gap-1.5">
                      {[0, 10, 25, 50, 75, 100].map(preset => (
                        <button
                          key={preset}
                          onClick={() => setAmount(preset)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                            amount === preset
                              ? 'bg-rose-500 text-white'
                              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
                          }`}
                        >
                          {preset}%
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {adjustmentType === 'saturation' && (
                  <SliderControl label="Saturation" value={saturationVal} onChange={setSaturationVal} min={-100} max={100} leftLabel="Muted" rightLabel="Vivid" />
                )}

                {adjustmentType === 'brightness' && (
                  <SliderControl label="Brightness" value={brightnessVal} onChange={setBrightnessVal} min={-100} max={100} leftLabel="Darker" rightLabel="Brighter" />
                )}

                {adjustmentType === 'contrast' && (
                  <SliderControl label="Contrast" value={contrastVal} onChange={setContrastVal} min={-100} max={100} leftLabel="Flat" rightLabel="Punchy" />
                )}

                {adjustmentType === 'hue-rotate' && (
                  <SliderControl label="Hue rotation" value={hueRotate} onChange={setHueRotate} min={0} max={360} suffix="°" leftLabel="0°" rightLabel="360°" />
                )}

                {adjustmentType === 'vibrance' && (
                  <SliderControl label="Vibrance" value={vibranceVal} onChange={setVibranceVal} min={-100} max={100} leftLabel="Muted" rightLabel="Boosted" />
                )}

                {adjustmentType === 'gamma' && (
                  <SliderControl label="Gamma" value={Math.round(gammaVal * 100)} onChange={v => setGammaVal(v / 100)} min={10} max={300} displayValue={gammaVal.toFixed(1)} leftLabel="Dark" rightLabel="Bright" />
                )}

                {isOpacityType && (
                  <>
                    <SliderControl label="Opacity" value={opacityVal} onChange={setOpacityVal} min={0} max={100} suffix="%" leftLabel="Transparent" rightLabel="Opaque" />
                    <div className="flex flex-wrap gap-1.5">
                      {[0, 25, 50, 75, 100].map(preset => (
                        <button
                          key={preset}
                          onClick={() => setOpacityVal(preset)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                            opacityVal === preset
                              ? 'bg-rose-500 text-white'
                              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
                          }`}
                        >
                          {preset}%
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {adjustmentType === 'invert' && (
                  <ToggleControl label="Invert color" value={invertOn} onChange={setInvertOn} />
                )}

                {adjustmentType === 'grayscale' && (
                  <ToggleControl label="Enable grayscale" value={grayscaleOn} onChange={setGrayscaleOn} />
                )}

                {adjustmentType === 'sepia' && (
                  <ToggleControl label="Enable sepia" value={sepiaOn} onChange={setSepiaOn} />
                )}

                {adjustmentType === 'temperature' && (
                  <SliderControl label="Temperature" value={tempVal} onChange={setTempVal} min={-100} max={100} leftLabel="Cool" rightLabel="Warm" />
                )}

                {adjustmentType === 'mixer' && (
                  <SliderControl label="Mix ratio" value={mixRatio} onChange={setMixRatio} min={0} max={100} suffix="%" leftLabel="Color 2" rightLabel="Color 1" />
                )}

                {(adjustmentType === 'blend' || adjustmentType === 'overlay' || adjustmentType === 'multiply' || adjustmentType === 'screen' || adjustmentType === 'soft-light' || adjustmentType === 'hard-light' || adjustmentType === 'color-dodge' || adjustmentType === 'burn') && (
                  <div>
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Blend mode</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {blendModes.map(mode => (
                        <button
                          key={mode}
                          onClick={() => setBlendMode(mode)}
                          className={`px-2.5 py-2 text-xs rounded-lg capitalize font-medium transition-colors cursor-pointer ${
                            blendMode === mode
                              ? 'bg-rose-500 text-white shadow-sm'
                              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
                          }`}
                        >
                          {mode.replace('-', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {adjustmentType === 'equalizer' && (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Adjust individual RGB channels to balance the color.</p>
                    <SliderControl label="Red channel" value={redEq} onChange={setRedEq} min={-100} max={100} />
                    <SliderControl label="Green channel" value={greenEq} onChange={setGreenEq} min={-100} max={100} />
                    <SliderControl label="Blue channel" value={blueEq} onChange={setBlueEq} min={-100} max={100} />
                  </div>
                )}
              </div>
            </Panel>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Panel
              title="Live Preview"
              subtitle={isOpacityType ? 'Checkerboard shows transparency behind the color' : 'Original against the adjusted result'}
              actions={
                <Button size="sm" variant="secondary" onClick={() => copy(primaryOutput, isOpacityType ? 'RGBA' : 'HEX')}>
                  Copy {isOpacityType ? 'RGBA' : 'HEX'}
                </Button>
              }
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SwatchCard label="Original" value={baseColor.toUpperCase()} background={baseRgba} textColor={baseText} />
                <SwatchCard
                  label="Adjusted"
                  value={isOpacityType ? adjustedRgba : adjustedColor.toUpperCase()}
                  background={adjustedRgba}
                  textColor={adjustedText}
                  highlight
                />
              </div>
              {isOpacityType && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    <span>Opaque</span>
                    <span>Alpha {Math.round(adjustedAlpha * 100)}%</span>
                    <span>Transparent</span>
                  </div>
                  <div className="relative h-4 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 checkerboard">
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${adjustedRgb}, rgba(${adjR}, ${adjG}, ${adjB}, 0))` }} />
                  </div>
                </div>
              )}
            </Panel>

            <Panel
              title="Output Values"
              subtitle="Every representation updates live — click a tile to copy."
              actions={
                <button
                  onClick={() => copy(outputEntries.map(f => `${f.label}: ${f.value}`).join('\n'), 'All values')}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Copy All
                </button>
              }
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {outputEntries.map(entry => (
                  <button
                    key={entry.label}
                    onClick={() => copy(entry.value, entry.label)}
                    title={`Copy ${entry.label}: ${entry.value}`}
                    className="group text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 px-3.5 py-3 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{entry.label}</span>
                      <span className="text-[10px] font-semibold text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">Click to copy</span>
                    </div>
                    <span className="mt-1 block text-sm font-mono text-slate-800 dark:text-slate-100 break-all">{entry.value}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1">
                  Adjustment: <span className="font-semibold text-slate-700 dark:text-slate-200">{adjustmentLabels[adjustmentType]}</span>
                </span>
                {isAmountType && (
                  <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1">
                    Amount: <span className="font-semibold text-slate-700 dark:text-slate-200">{amount}%</span>
                  </span>
                )}
                {isOpacityType && (
                  <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1">
                    Alpha: <span className="font-semibold text-slate-700 dark:text-slate-200">{Math.round(adjustedAlpha * 100)}%</span>
                  </span>
                )}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </ToolContent>
  )
}

function amountLabel(type: AdjustmentType): string {
  switch (type) {
    case 'harmonizer': return 'Harmony strength'
    case 'dynamic-theme': return 'Theme shift'
    default: return 'Amount'
  }
}

function amountLeftLabel(type: AdjustmentType): string {
  switch (type) {
    case 'dynamic-theme': return 'Dark'
    case 'harmonizer': return 'Original'
    case 'grayscale':
    case 'sepia': return 'None'
    default: return '0%'
  }
}

function amountRightLabel(type: AdjustmentType): string {
  switch (type) {
    case 'dynamic-theme': return 'Light'
    case 'harmonizer': return 'Harmonized'
    default: return '100%'
  }
}

function Panel({ title, subtitle, actions, children }: { title: string; subtitle?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
          {subtitle && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        {actions}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  const shown = draft ?? value

  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={e => { setDraft(null); onChange(e.target.value) }}
          aria-label={`${label} picker`}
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
          aria-label={`${label} hex value`}
          placeholder="#f43f5e"
          className="min-w-0 flex-1 w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition"
        />
      </div>
    </div>
  )
}

function SwatchCard({ label, value, background, textColor, highlight = false }: { label: string; value: string; background: string; textColor: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border overflow-hidden bg-white dark:bg-slate-900 ${highlight ? 'border-rose-300 dark:border-rose-700 ring-1 ring-rose-200 dark:ring-rose-900/50' : 'border-slate-200 dark:border-slate-700'}`}>
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
        <span className={`text-[11px] font-semibold uppercase tracking-wider ${highlight ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>{label}</span>
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">{value}</span>
      </div>
      <div className="relative h-40 sm:h-48 checkerboard">
        <div className="absolute inset-0" style={{ backgroundColor: background }} />
        <div className="relative h-full flex flex-col items-center justify-center gap-1 px-3 text-center" style={{ color: textColor }}>
          <span className="text-4xl font-bold tracking-tight leading-none">Aa</span>
          <span className="text-[11px] font-mono opacity-80 break-all">{value}</span>
        </div>
      </div>
    </div>
  )
}

function SliderControl({ label, value, onChange, min, max, step, suffix, displayValue, leftLabel, rightLabel }: {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  step?: number
  suffix?: string
  displayValue?: string
  leftLabel?: string
  rightLabel?: string
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</label>
        <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-mono text-slate-700 dark:text-slate-200">
          {displayValue !== undefined ? displayValue : value}{suffix || ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step || 1}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500"
      />
      {(leftLabel || rightLabel) && (
        <div className="flex justify-between mt-1.5">
          <span className="text-[11px] text-slate-400 dark:text-slate-500">{leftLabel || ''}</span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">{rightLabel || ''}</span>
        </div>
      )}
    </div>
  )
}

function ToggleControl({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 px-3.5 py-3">
      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
      <button
        onClick={() => onChange(!value)}
        role="switch"
        aria-checked={value}
        aria-label={label}
        className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer ${value ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-600'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform shadow-sm ${value ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  )
}
