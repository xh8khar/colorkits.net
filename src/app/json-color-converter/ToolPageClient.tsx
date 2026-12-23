'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="JSON Color Converter" description="Convert colors to and from structured JSON color format." convertFn={cssColorConverter} exampleInput={example} colorPreview="#ff0044" />
  )
}
