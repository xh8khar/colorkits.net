'use client'

interface OutputPanelProps {
  label: string
  value: string
  placeholder?: string
  error?: string
  colorPreview?: string
}

export default function OutputPanel({ label, value, placeholder = '', error, colorPreview }: OutputPanelProps) {
  if (error) {
    return (
      <div className="flex flex-col overflow-hidden rounded-3xl border border-red-300 bg-[var(--surface)] shadow-soft dark:border-red-800">
        <div className="flex items-center justify-between border-b border-red-200 bg-red-50 px-4 py-3 dark:border-red-800 dark:bg-red-900/20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-red-500">{label}</span>
        </div>
        <div className="flex items-start gap-3 p-4 text-sm text-red-600 dark:text-red-400">
          <svg className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <pre className="whitespace-pre-wrap font-mono text-xs">{error}</pre>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-secondary)]/70 px-4 py-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
          {label}
          {value && <span className="ml-2 font-normal normal-case tracking-normal text-slate-500 dark:text-slate-400">({value.length} chars)</span>}
        </span>
        {colorPreview && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{colorPreview}</span>
            <span className="h-5 w-5 rounded-md border border-black/10 dark:border-white/15" style={{ backgroundColor: colorPreview }} />
          </div>
        )}
      </div>
      {colorPreview && value && (
        <div className="relative flex h-20 w-full items-center justify-center border-b border-[var(--border)]" style={{ backgroundColor: colorPreview }}>
          {(() => {
            const hex = colorPreview.startsWith('#') ? colorPreview : '#' + colorPreview
            const r = parseInt(hex.slice(1, 3), 16)
            const g = parseInt(hex.slice(3, 5), 16)
            const b = parseInt(hex.slice(5, 7), 16)
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
            const textColor = luminance > 0.5 ? '#1e293b' : '#f8fafc'
            return (
              <span className="font-mono text-lg font-bold tracking-wider" style={{ color: textColor }}>
                {colorPreview}
              </span>
            )
          })()}
        </div>
      )}
      <div className="relative min-h-[140px] flex-1">
        {!value && placeholder && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <svg className="mx-auto mb-2 h-8 w-8 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <p className="text-sm text-slate-500 dark:text-slate-400">{placeholder}</p>
            </div>
          </div>
        )}
        <textarea
          value={value}
          readOnly
          className="min-h-[140px] w-full resize-none bg-transparent p-4 font-mono text-sm text-slate-900 outline-none dark:text-white"
          spellCheck={false}
        />
      </div>
    </div>
  )
}
