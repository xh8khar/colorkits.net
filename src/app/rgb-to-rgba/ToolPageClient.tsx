'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToRgba } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return <ColorConverterTool title="RGB to RGBA" description="Convert RGB colors to RGBA with an alpha channel instantly." convertFn={rgbToRgba} exampleInput={example} colorPreview="#ff0044" />
}
