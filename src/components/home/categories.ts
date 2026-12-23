import type { ToolCategory } from '@/types'

export interface CategoryAccent {
  icon: string
  badge: string
  dot: string
}

export interface CategoryMeta {
  value: ToolCategory | 'all'
  label: string
  icon: string
  description: string
  accent: CategoryAccent
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    value: 'converter',
    label: 'Converters',
    icon: 'code',
    description: 'HEX, RGB, HSL, CMYK, LAB, OKLCH and developer code conversions.',
    accent: {
      icon: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
      badge: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
      dot: 'bg-blue-500',
    },
  },
  {
    value: 'picker',
    label: 'Pickers',
    icon: 'picker',
    description: 'Pick colors from screens, images, pixels and native color inputs.',
    accent: {
      icon: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
      badge: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
      dot: 'bg-amber-500',
    },
  },
  {
    value: 'palette',
    label: 'Palettes',
    icon: 'palette',
    description: 'Generate harmonious palettes for brands, interfaces and themes.',
    accent: {
      icon: 'bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400',
      badge: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300',
      dot: 'bg-purple-500',
    },
  },
  {
    value: 'gradient',
    label: 'Gradients',
    icon: 'gradient',
    description: 'Build linear, radial, conic, mesh and animated CSS gradients.',
    accent: {
      icon: 'bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
      badge: 'bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-300',
      dot: 'bg-pink-500',
    },
  },
  {
    value: 'accessibility',
    label: 'Accessibility',
    icon: 'contrast',
    description: 'Check WCAG, APCA, contrast ratios and color-blindness safety.',
    accent: {
      icon: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
      badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
      dot: 'bg-emerald-500',
    },
  },
  {
    value: 'image',
    label: 'Image Tools',
    icon: 'image',
    description: 'Extract palettes, find dominant colors and analyze any image.',
    accent: {
      icon: 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
      badge: 'bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300',
      dot: 'bg-orange-500',
    },
  },
  {
    value: 'adjustment',
    label: 'Adjustments',
    icon: 'adjust',
    description: 'Lighten, darken, blend, balance and fine-tune colors.',
    accent: {
      icon: 'bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400',
      badge: 'bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300',
      dot: 'bg-teal-500',
    },
  },
  {
    value: 'reference',
    label: 'References',
    icon: 'swatch',
    description: 'Browse named colors, flags, brands, teams and color libraries.',
    accent: {
      icon: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400',
      badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300',
      dot: 'bg-indigo-500',
    },
  },
  {
    value: 'utility',
    label: 'Utilities',
    icon: 'wand',
    description: 'Export, import, share and manage color assets and snippets.',
    accent: {
      icon: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400',
      badge: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300',
      dot: 'bg-cyan-500',
    },
  },
]

export const ALL_CATEGORY: CategoryMeta = {
  value: 'all',
  label: 'All Tools',
  icon: 'layout',
  description: 'Every free color tool on ColorKits in one place.',
  accent: {
    icon: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    badge: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    dot: 'bg-slate-500',
  },
}

const CATEGORY_BY_VALUE = new Map<CategoryMeta['value'], CategoryMeta>(
  [ALL_CATEGORY, ...CATEGORY_META].map(category => [category.value, category])
)

export function getCategoryMeta(value: ToolCategory | 'all'): CategoryMeta {
  return CATEGORY_BY_VALUE.get(value) ?? ALL_CATEGORY
}
