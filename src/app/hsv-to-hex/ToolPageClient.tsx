'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hsvToHex } from '@/lib/converters'

const example = 'hsv(348, 100%, 100%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HSV to HEX" description="Convert HSV (Hue, Saturation, Value) color values to HEX codes instantly." convertFn={hsvToHex} exampleInput={example} colorPreview="#ff0044" />
  )
}
