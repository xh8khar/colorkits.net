'use client'

import { useState, useMemo, useCallback, type ReactNode } from 'react'
import ToolContent from './ToolContent'
import { getToolContent } from '@/lib/toolContent'
import { usePathname } from 'next/navigation'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'

interface ColorStop {
  id: string
  color: string
  position: number
}

interface GradientGeneratorToolProps {
  title: string
  description: string
  gradientType: 'linear' | 'radial' | 'conic' | 'mesh' | 'css' | 'svg' | 'animated' | 'text' | 'button' | 'background' | 'border' | 'shadow' | 'multi-stop' | 'three-color' | 'four-color' | 'mixer' | 'reverser' | 'angle' | 'preview' | 'exporter' | 'tailwind' | 'bootstrap' | 'glass' | 'aurora' | 'metallic' | 'neon' | 'pastel' | 'instagram' | 'noise' | 'grain' | 'svg-mesh' | 'animation' | 'overlay' | 'code-generator' | 'library'
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 9)
}

function isValidHex(s: string): boolean {
  return /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(s.trim())
}

const presetGradients: Record<string, { colors: string[]; angle?: number; type: 'linear' | 'radial' | 'conic' }> = {
  instagram: { colors: ['#feda77', '#f58529', '#dd2a7b', '#8134af', '#515bd4'], angle: 45, type: 'linear' },
  aurora: { colors: ['#00d2ff', '#3a7bd5', '#8e44ad', '#e74c3c', '#f39c12'], angle: 135, type: 'linear' },
  neon: { colors: ['#f9d423', '#ff4e50'], angle: 90, type: 'linear' },
  pastel: { colors: ['#ffecd2', '#fcb69f'], angle: 135, type: 'linear' },
  metallic: { colors: ['#e0c3fc', '#8ec5fc'], angle: 90, type: 'linear' },
  glass: { colors: ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)'], angle: 135, type: 'linear' },
}

function CardSection({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
        {actions}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

function gradientTypeLabel(type: string): string {
  return type.split('-').map(word => {
    if (word === 'css' || word === 'svg') return word.toUpperCase()
    return word.charAt(0).toUpperCase() + word.slice(1)
  }).join(' ')
}

function GradientHeader({
  title,
  description,
  gradientType,
  meta,
}: {
  title: string
  description: string
  gradientType: string
  meta?: string[]
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-pink-600 dark:border-pink-500/30 dark:bg-pink-500/10 dark:text-pink-400">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
          Gradient Generator · {gradientTypeLabel(gradientType)}
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">{title}</h1>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2 text-[11px] font-medium">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live preview
        </span>
        <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">CSS + SVG output</span>
        {(meta ?? []).map(item => (
          <span key={item} className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-slate-600 dark:text-slate-300">{item}</span>
        ))}
      </div>
    </div>
  )
}

const MESH_CENTERS = [
  { x: '0%', y: '0%' }, { x: '50%', y: '0%' }, { x: '100%', y: '0%' },
  { x: '0%', y: '50%' }, { x: '50%', y: '50%' }, { x: '100%', y: '50%' },
  { x: '0%', y: '100%' }, { x: '50%', y: '100%' }, { x: '100%', y: '100%' },
]

function MeshGradient({ title, description }: { title: string; description: string }) {
  const { addToast } = useToast()
  const defaultColors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6', '#e67e22', '#1abc9c', '#e74c3c', '#3498db']
  const [points, setPoints] = useState(
    Array.from({ length: 9 }, (_, i) => ({
      id: i,
      color: defaultColors[i],
      row: Math.floor(i / 3),
      col: i % 3,
    }))
  )

  const updateColor = (id: number, color: string) => setPoints(prev => prev.map(p => p.id === id ? { ...p, color } : p))

  const meshBackground = useMemo(() =>
    points.map((p, i) => `radial-gradient(ellipse at ${MESH_CENTERS[i].x} ${MESH_CENTERS[i].y}, ${p.color} 0%, transparent 50%)`).join(', ')
  , [points])

  const meshCss = useMemo(() => {
    const layers = points.map((p, i) => `    radial-gradient(ellipse at ${MESH_CENTERS[i].x} ${MESH_CENTERS[i].y}, ${p.color} 0%, transparent 50%)`).join(',\n')
    return `.mesh-gradient {\n  background:\n${layers};\n}`
  }, [points])

  const handleCopy = useCallback(async () => {
    try { await navigator.clipboard.writeText(meshCss); addToast('CSS copied', 'success') }
    catch { addToast('Failed to copy', 'error') }
  }, [meshCss, addToast])

  const handleRandomize = useCallback(() => {
    setPoints(prev => prev.map(p => ({ ...p, color: `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}` })))
    addToast('Randomized', 'info')
  }, [addToast])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <GradientHeader title={title} description={description} gradientType="mesh" meta={['9 control points']} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <CardSection title="Mesh Preview">
            <div className="w-full h-[420px] rounded-xl border border-slate-200 dark:border-slate-600 shadow-inner" style={{ background: meshBackground }} />
          </CardSection>
          <CardSection title="CSS Code" actions={<Button variant="ghost" size="sm" onClick={handleCopy}>Copy CSS</Button>}>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre">{meshCss}</pre>
          </CardSection>
        </div>
        <div className="space-y-6">
          <CardSection title="Control Points (3×3)">
            <div className="grid grid-cols-3 gap-3">
              {points.map(p => (
                <div key={p.id} className="flex flex-col items-center gap-1">
                  <input type="color" value={p.color} onChange={e => updateColor(p.id, e.target.value)} className="w-12 h-12 rounded border border-slate-300 dark:border-slate-600 cursor-pointer bg-transparent" />
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{p.color}</span>
                </div>
              ))}
            </div>
          </CardSection>
          <CardSection title="Actions">
            <div className="space-y-2">
              <Button onClick={handleCopy} size="sm" className="w-full justify-start" icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              }>Copy CSS</Button>
              <Button onClick={handleRandomize} variant="secondary" size="sm" className="w-full justify-start" icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              }>Randomize</Button>
            </div>
          </CardSection>
        </div>
      </div>
    </div>
  )
}

function GrainGradient({ title, description }: { title: string; description: string }) {
  const { addToast } = useToast()
  const [stops, setStops] = useState<ColorStop[]>(() => [
    { id: generateId(), color: '#ff6b6b', position: 0 },
    { id: generateId(), color: '#4d96ff', position: 100 },
  ])
  const [intensity, setIntensity] = useState(30)

  const updateStop = (id: string, updates: Partial<ColorStop>) => setStops(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  const sortedStops = useMemo(() => [...stops].sort((a, b) => a.position - b.position), [stops])

  const gradientCss = useMemo(() => {
    const s = sortedStops.map(st => `${st.color} ${st.position}%`).join(', ')
    return `linear-gradient(135deg, ${s})`
  }, [sortedStops])

  const grainSvg = useMemo(() => {
    const stopsXml = sortedStops.map(st => `      <stop offset="${st.position}%" stop-color="${st.color}" />`).join('\n')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
${stopsXml}
    </linearGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${(intensity / 100).toFixed(2)} 0" in="noise" result="coloredNoise" />
      <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)" filter="url(#grain)" />
</svg>`
  }, [sortedStops, intensity])

  const handleCopy = useCallback(async () => {
    try { await navigator.clipboard.writeText(grainSvg); addToast('SVG copied', 'success') }
    catch { addToast('Failed to copy', 'error') }
  }, [grainSvg, addToast])

  const addStop = () => {
    if (stops.length >= 4) { addToast('Maximum 4 stops', 'error'); return }
    const last = stops[stops.length - 1]
    setStops(prev => [...prev, { id: generateId(), color: '#888888', position: last ? Math.min(100, last.position + 20) : 50 }])
  }

  const removeStop = (id: string) => {
    if (stops.length <= 2) { addToast('Need at least 2 stops', 'error'); return }
    setStops(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <GradientHeader title={title} description={description} gradientType="grain" meta={['SVG noise filter']} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <CardSection title="Grain Preview">
            <div className="relative w-full h-80 rounded-xl border border-slate-200 dark:border-slate-600 overflow-hidden shadow-inner">
              <div className="absolute inset-0" style={{ background: gradientCss }} />
              <svg className="absolute inset-0 w-full h-full" style={{ opacity: intensity / 100 }}>
                <defs>
                  <filter id="grain-preview">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
                    <feColorMatrix type="saturate" values="0" in="noise" />
                  </filter>
                </defs>
                <rect width="100%" height="100%" filter="url(#grain-preview)" />
              </svg>
            </div>
          </CardSection>
          <CardSection title="SVG Code" actions={<Button variant="ghost" size="sm" onClick={handleCopy}>Copy SVG</Button>}>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre">{grainSvg}</pre>
          </CardSection>
        </div>
        <div className="space-y-6">
          <CardSection title="Color Stops">
            <div className="relative h-8 rounded-lg overflow-hidden mb-3" style={{ background: gradientCss }} />
            {stops.map(stop => (
              <div key={stop.id} className="flex items-center gap-2 mb-2">
                <input type="color" value={stop.color} onChange={e => updateStop(stop.id, { color: e.target.value })} className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer bg-transparent" />
                <input type="text" value={stop.color} onChange={e => { const v = e.target.value; if (isValidHex(v)) updateStop(stop.id, { color: v }) }} className="w-24 px-2 py-1 text-xs font-mono rounded border border-slate-200 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200" />
                <input type="range" min={0} max={100} value={stop.position} onChange={e => updateStop(stop.id, { position: Number(e.target.value) })} className="flex-1 h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500" />
                <span className="text-xs text-slate-400 w-8">{stop.position}%</span>
                <button onClick={() => removeStop(stop.id)} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
            {stops.length < 4 && (
              <button onClick={addStop} className="text-xs text-slate-500 hover:text-rose-500 transition-colors">+ Add stop</button>
            )}
          </CardSection>
          <CardSection title="Grain Intensity">
            <div className="flex items-center gap-4">
              <input type="range" min={0} max={100} value={intensity} onChange={e => setIntensity(Number(e.target.value))} className="flex-1 h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500" />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 w-10 text-right">{intensity}%</span>
            </div>
          </CardSection>
          <CardSection title="Actions">
            <Button onClick={handleCopy} size="sm" className="w-full justify-start" icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            }>Copy SVG</Button>
          </CardSection>
        </div>
      </div>
    </div>
  )
}

function NoiseGradient({ title, description }: { title: string; description: string }) {
  const { addToast } = useToast()
  const [stops, setStops] = useState<ColorStop[]>(() => [
    { id: generateId(), color: '#2c3e50', position: 0 },
    { id: generateId(), color: '#3498db', position: 100 },
  ])
  const [scale, setScale] = useState(50)
  const [octaves, setOctaves] = useState(3)
  const [blendMode, setBlendMode] = useState('multiply')

  const blendModes = ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference']

  const updateStop = (id: string, updates: Partial<ColorStop>) => setStops(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  const sortedStops = useMemo(() => [...stops].sort((a, b) => a.position - b.position), [stops])

  const gradientCss = useMemo(() => {
    const s = sortedStops.map(st => `${st.color} ${st.position}%`).join(', ')
    return `linear-gradient(135deg, ${s})`
  }, [sortedStops])

  const noiseSvg = useMemo(() => {
    const freq = (scale / 100).toFixed(2)
    const stopsXml = sortedStops.map(st => `      <stop offset="${st.position}%" stop-color="${st.color}" />`).join('\n')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
${stopsXml}
    </linearGradient>
    <filter id="noise" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${octaves}" result="noise" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0" in="noise" result="coloredNoise" />
      <feBlend in="SourceGraphic" in2="coloredNoise" mode="${blendMode}" />
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)" filter="url(#noise)" />
</svg>`
  }, [sortedStops, scale, octaves, blendMode])

  const handleCopy = useCallback(async () => {
    try { await navigator.clipboard.writeText(noiseSvg); addToast('SVG copied', 'success') }
    catch { addToast('Failed to copy', 'error') }
  }, [noiseSvg, addToast])

  const addStop = () => {
    if (stops.length >= 4) { addToast('Maximum 4 stops', 'error'); return }
    const last = stops[stops.length - 1]
    setStops(prev => [...prev, { id: generateId(), color: '#888888', position: last ? Math.min(100, last.position + 20) : 50 }])
  }

  const removeStop = (id: string) => {
    if (stops.length <= 2) { addToast('Need at least 2 stops', 'error'); return }
    setStops(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <GradientHeader title={title} description={description} gradientType="noise" meta={['Turbulence + blend modes']} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <CardSection title="Noise Preview">
            <div className="relative w-full h-80 rounded-xl border border-slate-200 dark:border-slate-600 overflow-hidden shadow-inner">
              <div className="absolute inset-0" style={{ background: gradientCss }} />
              <svg className="absolute inset-0 w-full h-full" style={{ mixBlendMode: blendMode as React.CSSProperties['mixBlendMode'], opacity: 0.6 }}>
                <defs>
                  <filter id="noise-preview">
                    <feTurbulence type="fractalNoise" baseFrequency={(scale / 100).toFixed(2)} numOctaves={octaves} result="noise" />
                    <feColorMatrix type="saturate" values="0" in="noise" />
                  </filter>
                </defs>
                <rect width="100%" height="100%" filter="url(#noise-preview)" />
              </svg>
            </div>
          </CardSection>
          <CardSection title="SVG Code" actions={<Button variant="ghost" size="sm" onClick={handleCopy}>Copy SVG</Button>}>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre">{noiseSvg}</pre>
          </CardSection>
        </div>
        <div className="space-y-6">
          <CardSection title="Color Stops">
            <div className="relative h-8 rounded-lg overflow-hidden mb-3" style={{ background: gradientCss }} />
            {stops.map(stop => (
              <div key={stop.id} className="flex items-center gap-2 mb-2">
                <input type="color" value={stop.color} onChange={e => updateStop(stop.id, { color: e.target.value })} className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer bg-transparent" />
                <input type="text" value={stop.color} onChange={e => { const v = e.target.value; if (isValidHex(v)) updateStop(stop.id, { color: v }) }} className="w-24 px-2 py-1 text-xs font-mono rounded border border-slate-200 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200" />
                <input type="range" min={0} max={100} value={stop.position} onChange={e => updateStop(stop.id, { position: Number(e.target.value) })} className="flex-1 h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500" />
                <span className="text-xs text-slate-400 w-8">{stop.position}%</span>
                <button onClick={() => removeStop(stop.id)} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
            {stops.length < 4 && (
              <button onClick={addStop} className="text-xs text-slate-500 hover:text-rose-500 transition-colors">+ Add stop</button>
            )}
          </CardSection>
          <CardSection title="Noise Parameters">
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Scale: {scale}</span>
                <input type="range" min={5} max={200} value={scale} onChange={e => setScale(Number(e.target.value))} className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500" />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Octaves: {octaves}</span>
                <input type="range" min={1} max={8} step={1} value={octaves} onChange={e => setOctaves(Number(e.target.value))} className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500" />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Blend Mode</span>
                <select value={blendMode} onChange={e => setBlendMode(e.target.value)} className="w-full px-2 py-1.5 text-xs rounded border border-slate-200 dark:border-slate-700 bg-transparent text-slate-800 dark:text-slate-200">
                  {blendModes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>
          </CardSection>
          <CardSection title="Actions">
            <Button onClick={handleCopy} size="sm" className="w-full justify-start" icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            }>Copy SVG</Button>
          </CardSection>
        </div>
      </div>
    </div>
  )
}

function SvgMeshGradient({ title, description }: { title: string; description: string }) {
  const { addToast } = useToast()
  const defaultColors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6', '#e67e22', '#1abc9c', '#e74c3c', '#3498db']
  const [points, setPoints] = useState(
    Array.from({ length: 9 }, (_, i) => ({
      id: i,
      color: defaultColors[i],
      row: Math.floor(i / 3),
      col: i % 3,
    }))
  )

  const updateColor = (id: number, color: string) => setPoints(prev => prev.map(p => p.id === id ? { ...p, color } : p))

  const svgMeshCode = useMemo(() => {
    const cx = (col: number) => (col / 2) * 400
    const cy = (row: number) => (row / 2) * 400

    const circles = points.map(p =>
      `    <circle cx="${cx(p.col)}" cy="${cy(p.row)}" r="200" fill="${p.color}" opacity="0.6" />`
    ).join('\n')

    const gridLines: string[] = []
    for (let r = 0; r < 3; r++) {
      gridLines.push(`    <line x1="${cx(0)}" y1="${cy(r)}" x2="${cx(2)}" y2="${cy(r)}" stroke="rgba(255,255,255,0.3)" stroke-width="2" />`)
    }
    for (let c = 0; c < 3; c++) {
      gridLines.push(`    <line x1="${cx(c)}" y1="${cy(0)}" x2="${cx(c)}" y2="${cy(2)}" stroke="rgba(255,255,255,0.3)" stroke-width="2" />`)
    }

    const dots = points.map(p =>
      `  <circle cx="${cx(p.col)}" cy="${cy(p.row)}" r="8" fill="${p.color}" stroke="white" stroke-width="2" />`
    ).join('\n')

    const beziers: string[] = []
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        const x1 = cx(c), y1 = cy(r)
        const x2 = cx(c + 1), y2 = cy(r)
        const midX = (x1 + x2) / 2
        const controlY = y1 + 40
        beziers.push(`    <path d="M ${x1} ${y1} Q ${midX} ${controlY}, ${x2} ${y2}" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />`)
      }
    }
    for (let c = 0; c < 3; c++) {
      for (let r = 0; r < 2; r++) {
        const x1 = cx(c), y1 = cy(r)
        const x2 = cx(c), y2 = cy(r + 1)
        const midY = (y1 + y2) / 2
        const controlX = x1 + 40
        beziers.push(`    <path d="M ${x1} ${y1} Q ${controlX} ${midY}, ${x2} ${y2}" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" />`)
      }
    }

    return `<svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="mesh-blur">
      <feGaussianBlur stdDeviation="80" />
    </filter>
  </defs>
  <rect width="400" height="400" fill="#f8fafc" />
  <g filter="url(#mesh-blur)">
${circles}
  </g>
${beziers.join('\n')}
${gridLines.join('\n')}
${dots}
</svg>`
  }, [points])

  const handleCopy = useCallback(async () => {
    try { await navigator.clipboard.writeText(svgMeshCode); addToast('SVG copied', 'success') }
    catch { addToast('Failed to copy', 'error') }
  }, [svgMeshCode, addToast])

  const handleRandomize = useCallback(() => {
    setPoints(prev => prev.map(p => ({ ...p, color: `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}` })))
    addToast('Randomized', 'info')
  }, [addToast])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <GradientHeader title={title} description={description} gradientType="svg-mesh" meta={['9 control points', 'SVG blur filter']} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <CardSection title="SVG Mesh Preview">
            <div className="w-full h-[420px] rounded-xl border border-slate-200 dark:border-slate-600 overflow-hidden bg-white dark:bg-slate-800 shadow-inner">
              <svg width="100%" height="100%" viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <filter id="svg-mesh-blur">
                    <feGaussianBlur stdDeviation="80" />
                  </filter>
                </defs>
                <rect width="400" height="400" fill="#f8fafc" className="dark:fill-slate-900" />
                <g filter="url(#svg-mesh-blur)">
                  {points.map(p => (
                    <circle key={p.id} cx={(p.col / 2) * 400} cy={(p.row / 2) * 400} r="200" fill={p.color} opacity="0.6" />
                  ))}
                </g>
                {[0, 1, 2].map(r => [0, 1].map(c => {
                  const x1 = (c / 2) * 400, y1 = (r / 2) * 400
                  const x2 = ((c + 1) / 2) * 400, y2 = (r / 2) * 400
                  const midX = (x1 + x2) / 2
                  return (
                    <path key={`bh-${r}-${c}`} d={`M ${x1} ${y1} Q ${midX} ${y1 + 40}, ${x2} ${y2}`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                  )
                }))}
                {[0, 1, 2].map(c => [0, 1].map(r => {
                  const x1 = (c / 2) * 400, y1 = (r / 2) * 400
                  const x2 = (c / 2) * 400, y2 = ((r + 1) / 2) * 400
                  const midY = (y1 + y2) / 2
                  return (
                    <path key={`bv-${c}-${r}`} d={`M ${x1} ${y1} Q ${x1 + 40} ${midY}, ${x2} ${y2}`} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                  )
                }))}
                {[0, 1, 2].map(r => (
                  <line key={`hl-${r}`} x1="0" y1={(r / 2) * 400} x2="400" y2={(r / 2) * 400} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                ))}
                {[0, 1, 2].map(c => (
                  <line key={`vl-${c}`} x1={(c / 2) * 400} y1="0" x2={(c / 2) * 400} y2="400" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                ))}
                {points.map(p => (
                  <circle key={`dot-${p.id}`} cx={(p.col / 2) * 400} cy={(p.row / 2) * 400} r="8" fill={p.color} stroke="white" strokeWidth="2" />
                ))}
              </svg>
            </div>
          </CardSection>
          <CardSection title="SVG Code" actions={<Button variant="ghost" size="sm" onClick={handleCopy}>Copy SVG</Button>}>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto whitespace-pre">{svgMeshCode}</pre>
          </CardSection>
        </div>
        <div className="space-y-6">
          <CardSection title="Control Points (3×3)">
            <div className="grid grid-cols-3 gap-3">
              {points.map(p => (
                <div key={p.id} className="flex flex-col items-center gap-1">
                  <input type="color" value={p.color} onChange={e => updateColor(p.id, e.target.value)} className="w-12 h-12 rounded border border-slate-300 dark:border-slate-600 cursor-pointer bg-transparent" />
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{p.color}</span>
                </div>
              ))}
            </div>
          </CardSection>
          <CardSection title="Actions">
            <div className="space-y-2">
              <Button onClick={handleCopy} size="sm" className="w-full justify-start" icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              }>Copy SVG</Button>
              <Button onClick={handleRandomize} variant="secondary" size="sm" className="w-full justify-start" icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              }>Randomize</Button>
            </div>
          </CardSection>
        </div>
      </div>
    </div>
  )
}

export default function GradientGeneratorTool({ title, description, gradientType }: GradientGeneratorToolProps) {
  const { addToast } = useToast()

  const defaultStopsCount = gradientType === 'three-color' ? 3 : gradientType === 'four-color' ? 4 : gradientType === 'multi-stop' ? 5 : 2
  const fallbackColors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6', '#f97316', '#14b8a6', '#ec4899']

  const [stops, setStops] = useState<ColorStop[]>(() =>
    Array.from({ length: defaultStopsCount }, (_, i) => ({
      id: generateId(),
      color: presetGradients.pastel.colors[i] || fallbackColors[i % fallbackColors.length],
      position: Math.round((i / (defaultStopsCount - 1 || 1)) * 100),
    }))
  )
  const [gradientStyle, setGradientStyle] = useState<'linear' | 'radial' | 'conic'>('linear')
  const [angle, setAngle] = useState(135)
  const [animationDuration, setAnimationDuration] = useState(5)
  const [animate, setAnimate] = useState(false)
  const [codeTab, setCodeTab] = useState<'css' | 'svg'>('css')

  const showTypeSelector = gradientType === 'linear' || gradientType === 'radial' || gradientType === 'conic' || gradientType === 'angle'

  const pathname = usePathname()
  const toolId = pathname?.replace(/^\//, '')?.replace(/\/$/, '') || ''
  const content = useMemo(() => getToolContent(toolId), [toolId])

  const updateStop = useCallback((id: string, updates: Partial<ColorStop>) => {
    setStops(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  }, [])

  const addStop = useCallback(() => {
    if (stops.length >= 8) { addToast('Maximum 8 color stops', 'error'); return }
    const last = stops[stops.length - 1]
    const pos = last ? Math.min(100, last.position + 10) : 50
    setStops(prev => [...prev, { id: generateId(), color: '#888888', position: pos }])
  }, [stops, addToast])

  const removeStop = useCallback((id: string) => {
    if (stops.length <= 2) { addToast('Need at least 2 stops', 'error'); return }
    setStops(prev => prev.filter(s => s.id !== id))
  }, [stops.length, addToast])

  const sortedStops = useMemo(() => [...stops].sort((a, b) => a.position - b.position), [stops])

  const gradientStopsStr = useMemo(() =>
    sortedStops.map(s => `${s.color} ${s.position}%`).join(', ')
  , [sortedStops])

  const gradientBackground = useMemo(() => {
    if (gradientStyle === 'radial') return `radial-gradient(circle at center, ${gradientStopsStr})`
    if (gradientStyle === 'conic') return `conic-gradient(from ${angle}deg, ${gradientStopsStr})`
    return `linear-gradient(${angle}deg, ${gradientStopsStr})`
  }, [gradientStyle, gradientStopsStr, angle])

  const cssCode = useMemo(() => {
    const stopsCss = sortedStops.map(s => `  ${s.color} ${s.position}%`).join(',\n')
    const bg = gradientStyle === 'radial'
      ? `radial-gradient(circle at center,\n${stopsCss}\n)`
      : gradientStyle === 'conic'
        ? `conic-gradient(from ${angle}deg,\n${stopsCss}\n)`
        : `linear-gradient(${angle}deg,\n${stopsCss}\n)`

    const lines: string[] = ['.gradient {', `  background: ${bg.replace(/\n/g, '\n  ')};`]
    if (gradientType === 'glass') {
      lines.push('  backdrop-filter: blur(16px);')
      lines.push('  -webkit-backdrop-filter: blur(16px);')
      lines.push('  border: 1px solid rgba(255, 255, 255, 0.2);')
    }
    if (gradientType === 'text') {
      lines.push('  -webkit-background-clip: text;')
      lines.push('  -webkit-text-fill-color: transparent;')
      lines.push('  background-clip: text;')
    }
    if (gradientType === 'animated' || animate) {
      lines.push('  animation: gradient-anim ' + animationDuration + 's ease infinite;')
      lines.push('  background-size: 400% 400%;')
    }
    lines.push('}')
    if (gradientType === 'animated' || animate) {
      lines.push('')
      lines.push('@keyframes gradient-anim {')
      lines.push('  0% { background-position: 0% 50%; }')
      lines.push('  50% { background-position: 100% 50%; }')
      lines.push('  100% { background-position: 0% 50%; }')
      lines.push('}')
    }
    return lines.join('\n')
  }, [sortedStops, gradientStyle, angle, gradientType, animate, animationDuration])

  const svgCode = useMemo(() => {
    return `<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
${sortedStops.map(s => `      <stop offset="${s.position}%" stop-color="${s.color}" />`).join('\n')}
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)" />
</svg>`
  }, [sortedStops])

  const loadPreset = useCallback((name: string) => {
    const preset = presetGradients[name]
    if (!preset) return
    setStops(preset.colors.map((c, i) => ({
      id: generateId(),
      color: c,
      position: Math.round((i / (preset.colors.length - 1 || 1)) * 100),
    })))
    setAngle(preset.angle || 135)
    setGradientStyle(preset.type)
    addToast(`Loaded ${name} preset`, 'info')
  }, [addToast])

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(cssCode)
      addToast('CSS copied to clipboard', 'success')
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [cssCode, addToast])

  const handleCopySvg = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(svgCode)
      addToast('SVG copied to clipboard', 'success')
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [svgCode, addToast])

  const handleReverse = useCallback(() => {
    setStops(prev => [...prev].reverse().map((s, i, arr) => ({
      ...s,
      position: Math.round((i / (arr.length - 1 || 1)) * 100),
    })))
    addToast('Stops reversed', 'info')
  }, [addToast])

  const handleRandomize = useCallback(() => {
    setStops(prev => prev.map(s => ({
      ...s,
      color: `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`,
    })))
    addToast('Randomized colors', 'info')
  }, [addToast])

  const handleLoadExample = useCallback(() => {
    const example = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff']
    setStops(example.map((c, i) => ({
      id: generateId(),
      color: c,
      position: Math.round((i / (example.length - 1)) * 100),
    })))
    setAngle(135)
    setGradientStyle('linear')
    addToast('Example loaded', 'info')
  }, [addToast])

  if (gradientType === 'mesh') {
    return (
      <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
        <MeshGradient title={title} description={description} />
      </ToolContent>
    )
  }
  if (gradientType === 'grain') {
    return (
      <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
        <GrainGradient title={title} description={description} />
      </ToolContent>
    )
  }
  if (gradientType === 'noise') {
    return (
      <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
        <NoiseGradient title={title} description={description} />
      </ToolContent>
    )
  }
  if (gradientType === 'svg-mesh') {
    return (
      <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
        <SvgMeshGradient title={title} description={description} />
      </ToolContent>
    )
  }

  const showPresets = ['aurora', 'neon', 'metallic', 'pastel', 'instagram', 'glass', 'code-generator', 'library'].includes(gradientType)
  const activeCode = codeTab === 'svg' ? svgCode : cssCode
  const animationStyle = animate ? {
    backgroundSize: '400% 400%',
    animation: `gradient-anim ${animationDuration}s ease infinite`,
  } : {}

  return (
    <ToolContent title={title} description={description} howToUse={content.howToUse} faq={content.faq} relatedTools={content.relatedTools}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <GradientHeader
          title={title}
          description={description}
          gradientType={gradientType}
          meta={[`${stops.length} color stops`, ...(gradientType === 'animated' || gradientType === 'animation' ? [`${animationDuration}s loop`] : [])]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
          <div className="lg:col-span-7 space-y-5">
            {/* Preview */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Live Preview</h2>
                  <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pink-600 dark:border-pink-500/30 dark:bg-pink-500/10 dark:text-pink-400">
                    {gradientTypeLabel(gradientType)}
                  </span>
                </div>
                <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer hover:border-rose-300 dark:hover:border-rose-700 transition-colors">
                  <input
                    type="checkbox"
                    checked={animate}
                    onChange={e => setAnimate(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-600 accent-rose-500"
                  />
                  Animate
                </label>
              </div>

              <div className="p-4 sm:p-5">
                <div className="rounded-xl border border-black/5 dark:border-white/10 overflow-hidden shadow-inner bg-slate-100 dark:bg-slate-800">
                  {gradientType === 'text' ? (
                    <div
                      className="px-6 flex items-center justify-center text-center select-none"
                      style={{
                        background: gradientBackground,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: 'clamp(2.25rem, 6vw, 3.75rem)',
                        fontWeight: 800,
                        lineHeight: 1.15,
                        height: '16rem',
                        ...animationStyle,
                      }}
                    >
                      Gradient Text
                    </div>
                  ) : gradientType === 'glass' ? (
                    <div
                      className="relative h-72 sm:h-80 flex items-center justify-center"
                      style={{ background: gradientBackground, ...animationStyle }}
                    >
                      <div className="rounded-2xl border border-white/40 bg-white/20 px-8 py-6 text-lg font-semibold text-slate-800 dark:text-white backdrop-blur-xl shadow-xl">
                        Glass Effect
                      </div>
                    </div>
                  ) : (
                    <div
                      className="relative h-72 sm:h-80"
                      style={{ background: gradientBackground, ...animationStyle }}
                    >
                      <span className="absolute left-4 bottom-4 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-mono font-semibold text-white backdrop-blur-sm">
                        {gradientStyle}{gradientStyle !== 'radial' ? ` · ${angle}°` : ''}
                      </span>
                      {animate && (
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Animated · {animationDuration}s
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <Button
                    size="sm"
                    onClick={handleCopy}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    }
                  >
                    Copy CSS
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleCopySvg}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    }
                  >
                    Copy SVG
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleReverse}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    }
                  >
                    Reverse
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleRandomize}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    }
                  >
                    Randomize
                  </Button>
                  <Button size="sm" variant="ghost" onClick={handleLoadExample}>
                    Load Example
                  </Button>
                </div>
              </div>
            </section>

            {/* Code */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Gradient Code</h2>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
                    {(['css', 'svg'] as const).map(tab => (
                      <button
                        key={tab}
                        onClick={() => setCodeTab(tab)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                          codeTab === tab
                            ? 'bg-rose-500 text-white shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {tab.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => (codeTab === 'svg' ? handleCopySvg() : handleCopy())}>
                    Copy {codeTab.toUpperCase()}
                  </Button>
                </div>
              </div>
              <pre className="p-4 sm:p-5 text-xs leading-relaxed font-mono text-slate-100 bg-slate-950 overflow-auto max-h-[340px] whitespace-pre">{activeCode}</pre>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {/* Color stops */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Color Stops</h2>
                  <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">{stops.length}/8</span>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={addStop}
                  disabled={stops.length >= 8}
                  icon={
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  }
                >
                  Add Stop
                </Button>
              </div>
              <div className="p-4 sm:p-5">
                <div className="h-12 w-full rounded-xl border border-black/10 dark:border-white/10 shadow-inner mb-4" style={{ background: gradientBackground }} />
                <div className="space-y-2.5">
                  {stops.map((stop, index) => (
                    <div key={stop.id} className="flex flex-col sm:flex-row sm:items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2.5">
                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="color"
                          value={isValidHex(stop.color) ? stop.color : '#888888'}
                          onChange={e => updateStop(stop.id, { color: e.target.value })}
                          aria-label={`Stop ${index + 1} color`}
                          className="w-10 h-10 rounded-lg border border-slate-300 dark:border-slate-600 cursor-pointer bg-transparent shrink-0"
                        />
                        <input
                          type="text"
                          value={stop.color}
                          onChange={e => {
                            const val = e.target.value
                            if (isValidHex(val) || val.startsWith('#')) updateStop(stop.id, { color: val })
                          }}
                          aria-label={`Stop ${index + 1} HEX value`}
                          spellCheck={false}
                          className="w-24 px-2 py-1.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400"
                        />
                      </div>
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={stop.position}
                          onChange={e => updateStop(stop.id, { position: Number(e.target.value) })}
                          aria-label={`Stop ${index + 1} position`}
                          className="flex-1 h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500"
                        />
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 w-9 text-right shrink-0">{stop.position}%</span>
                      </div>
                      <button
                        onClick={() => removeStop(stop.id)}
                        disabled={stops.length <= 2}
                        className="self-end sm:self-auto p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                        title="Remove stop"
                        aria-label={`Remove stop ${index + 1}`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Options */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Gradient Settings</h2>
              </div>
              <div className="p-4 sm:p-5 space-y-5">
                {showTypeSelector && (
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Type</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['linear', 'radial', 'conic'] as const).map(type => (
                        <button
                          key={type}
                          onClick={() => setGradientStyle(type)}
                          className={`px-3 py-2 text-xs font-semibold rounded-lg capitalize border transition-all cursor-pointer ${
                            gradientStyle === type
                              ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {gradientStyle !== 'radial' ? (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Angle</label>
                      <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{angle}°</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      value={angle}
                      onChange={e => setAngle(Number(e.target.value))}
                      aria-label="Gradient angle"
                      className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500"
                    />
                  </div>
                ) : (
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Shape</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300">Circle at center</p>
                  </div>
                )}

                {(gradientType === 'animated' || gradientType === 'animation' || animate) && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Animation Duration</label>
                      <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{animationDuration}s</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      step={0.5}
                      value={animationDuration}
                      onChange={e => setAnimationDuration(Number(e.target.value))}
                      aria-label="Animation duration"
                      className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 cursor-pointer accent-rose-500"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/30">
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Type</span>
                  <span className="block mt-0.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 capitalize">{gradientStyle}</span>
                </div>
                <div className="px-4 py-3 border-r border-slate-200 dark:border-slate-700">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Angle</span>
                  <span className="block mt-0.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{gradientStyle === 'radial' ? 'Center' : `${angle}°`}</span>
                </div>
                <div className="px-4 py-3">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Stops</span>
                  <span className="block mt-0.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{stops.length}</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Presets */}
        {showPresets && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Quick Presets</h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Click a preset to load its colors, angle, and gradient type.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-4 sm:p-5">
              {Object.entries(presetGradients).map(([name, preset]) => (
                <button
                  key={name}
                  onClick={() => loadPreset(name)}
                  className="group text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 p-2 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div
                    className="h-20 w-full rounded-lg border border-black/5 dark:border-white/10 shadow-inner"
                    style={{ background: `linear-gradient(${preset.angle ?? 135}deg, ${preset.colors.join(', ')})` }}
                  />
                  <div className="flex items-center justify-between gap-2 mt-2 px-0.5">
                    <span className="text-xs font-semibold capitalize text-slate-700 dark:text-slate-200">{name}</span>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">{preset.colors.length} stops</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </ToolContent>
  )
}
