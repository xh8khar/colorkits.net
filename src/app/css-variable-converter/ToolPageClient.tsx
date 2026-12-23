'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="CSS Variable Converter" description="Convert color values to and from CSS custom property syntax." convertFn={cssColorConverter} exampleInput={example} colorPreview="#ff0044" />
  )
}
