'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="CSS Color Converter" description="Convert between all CSS color formats including named colors and functions." convertFn={cssColorConverter} exampleInput={example} colorPreview="#ff0044" />
  )
}
