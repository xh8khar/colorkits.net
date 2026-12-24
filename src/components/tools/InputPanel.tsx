'use client'

import { useRef, useCallback } from 'react'

interface InputPanelProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function InputPanel({ label, value, onChange, placeholder = '' }: InputPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsText(file)
  }, [onChange])

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-secondary)]/70 px-4 py-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{label}</span>
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-[var(--bg-tertiary)] hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
          <input ref={fileRef} type="file" accept=".txt,.css" className="hidden" onChange={handleFile} />
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          Choose File
        </label>
      </div>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[200px] w-full resize-y bg-transparent p-4 font-mono text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
        spellCheck={false}
      />
    </div>
  )
}
