'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { lchToRgb } from '@/lib/converters'

const example = 'lch(50%, 76, 23)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="LCH to RGB" description="Convert LCH (Lightness, Chroma, Hue) color values to RGB format instantly." convertFn={lchToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
