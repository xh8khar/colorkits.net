'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = 'slate-500'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="Tailwind Color Converter" description="Convert between Tailwind CSS color names and their hex values." convertFn={cssColorConverter} exampleInput={example} />
  )
}
