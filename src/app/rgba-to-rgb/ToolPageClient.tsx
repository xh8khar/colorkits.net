'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbaToRgb } from '@/lib/converters'

const example = 'rgba(255, 0, 68, 0.8)'

export default function ToolPageClient() {
  return <ColorConverterTool title="RGBA to RGB" description="Convert RGBA colors to RGB by removing the alpha channel." convertFn={rgbaToRgb} exampleInput={example} colorPreview="#ff0044" />
}
