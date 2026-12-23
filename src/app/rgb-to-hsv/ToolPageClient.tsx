'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToHsv } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to HSV" description="Convert RGB color values to HSV (Hue, Saturation, Value) format instantly." convertFn={rgbToHsv} exampleInput={example} colorPreview="#ff0044" />
  )
}
