'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="Batch Color Converter" description="Convert multiple colors at once between different color formats." convertFn={cssColorConverter} exampleInput={example} mode="batch" />
  )
}
