'use client'

import { useState } from 'react'
import { hexToToolInput } from '@/lib/colorPickerInput'

const QUICK_COLORS = [
  '#000000', '#ffffff', '#64748b', '#f43f5e', '#ef4444', '#f97316', '#f59e0b',
  '#eab308', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1',
  '#8b5cf6', '#d946ef', '#ec4899', '#78350f',
]

interface ColorPanelPickerProps {
  toolId?: string
  onSelect: (value: string) => void
}

function normalizeHex(value: string): string {
  const hex = value.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{6}$/.test(hex)) return `#${hex.toLowerCase()}`
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return `#${hex.split('').map(c => c + c).join('').toLowerCase()}`
  }
  return '#f43f5e'
}

export default function ColorPanelPicker({ toolId, onSelect }: ColorPanelPickerProps) {
  const [selected, setSelected] = useState('#f43f5e')

  const apply = (hex: string) => {
    const normalized = normalizeHex(hex)
    setSelected(normalized)
    onSelect(hexToToolInput(toolId, normalized))
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label
        className="group relative inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-black/10 shadow-inner ring-2 ring-[var(--surface)] transition-transform hover:scale-105 dark:border-white/15"
        title="Open color picker"
      >
        <input
          type="color"
          value={selected}
          onChange={e => apply(e.target.value)}
          aria-label="Pick a color manually"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <span className="pointer-events-none h-full w-full" style={{ backgroundColor: selected }} />
        <svg className="pointer-events-none absolute h-4 w-4 text-white mix-blend-difference" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      </label>
      <div className="flex min-w-[180px] flex-1 flex-wrap gap-1.5">
        {QUICK_COLORS.map(hex => (
          <button
            key={hex}
            type="button"
            onClick={() => apply(hex)}
            title={`Use ${hex.toUpperCase()}`}
            aria-label={`Select ${hex.toUpperCase()}`}
            className={`h-6 w-6 cursor-pointer rounded-lg border transition-all hover:scale-110 ${
              selected === hex ? 'border-rose-500 ring-2 ring-rose-400/40' : 'border-black/10 dark:border-white/15'
            }`}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  )
}
