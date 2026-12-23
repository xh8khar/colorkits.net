'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslToRgb } from '@/lib/converters'

const example = 'hsl(348, 100%, 50%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HSL to RGB" description="Convert HSL color values to RGB format instantly." convertFn={hslToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
