'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = 'red-500'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="Material Color Converter" description="Convert Material Design color names to their corresponding hex codes." convertFn={cssColorConverter} exampleInput={example} />
  )
}
