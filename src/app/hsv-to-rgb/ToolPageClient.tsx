'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hsvToRgb } from '@/lib/converters'

const example = 'hsv(348, 100%, 100%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HSV to RGB" description="Convert HSV (Hue, Saturation, Value) color values to RGB format instantly." convertFn={hsvToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
