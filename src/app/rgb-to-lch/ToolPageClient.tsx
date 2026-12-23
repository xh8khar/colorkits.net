'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToLch } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to LCH" description="Convert RGB color values to LCH (Lightness, Chroma, Hue) format instantly." convertFn={rgbToLch} exampleInput={example} colorPreview="#ff0044" />
  )
}
