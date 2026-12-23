'use client'

import { useMemo, useState } from 'react'
import ToolCard from './ToolCard'
import { tools } from '@/lib/navigation'
import type { ToolCategory } from '@/types'

const categories: { label: string; value: ToolCategory | 'all' }[] = [
  { label: 'All Tools', value: 'all' },
  { label: 'Converter', value: 'converter' },
  { label: 'Picker', value: 'picker' },
  { label: 'Palette', value: 'palette' },
  { label: 'Gradient', value: 'gradient' },
  { label: 'Accessibility', value: 'accessibility' },
  { label: 'Image', value: 'image' },
  { label: 'Adjustment', value: 'adjustment' },
  { label: 'Reference', value: 'reference' },
  { label: 'Utility', value: 'utility' },
]

export default function ToolGrid({ searchQuery = '' }: { searchQuery?: string }) {
  const [activeCategory, setActiveCategory] = useState<ToolCategory | 'all'>('all')

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: tools.length }
    for (const tool of tools) {
      map[tool.category] = (map[tool.category] || 0) + 1
    }
    return map
  }, [])

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tools.filter(t => {
      const matchCategory = activeCategory === 'all' || t.category === activeCategory
      const matchSearch = !query ||
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
      return matchCategory && matchSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section>
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              activeCategory === cat.value
                ? 'bg-rose-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat.label}
            <span className={`ml-1.5 text-xs ${activeCategory === cat.value ? 'text-rose-100' : 'text-slate-400 dark:text-slate-500'}`}>
              {counts[cat.value] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 dark:text-slate-400">
            No tools found{searchQuery ? ` for \u201c${searchQuery}\u201d` : ''}
            {activeCategory !== 'all' ? ' in this category' : ''}.
          </p>
          <button
            onClick={() => setActiveCategory('all')}
            className="mt-3 text-sm font-medium text-rose-500 hover:text-rose-600 dark:hover:text-rose-400"
          >
            Show all categories
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Showing {filtered.length} of {tools.length} tools
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
