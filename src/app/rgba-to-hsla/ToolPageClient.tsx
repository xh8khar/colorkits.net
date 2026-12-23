'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbaToHsla } from '@/lib/converters'

const example = 'rgba(255, 0, 68, 0.8)'

export default function ToolPageClient() {
  return <ColorConverterTool title="RGBA to HSLA" description="Convert RGBA colors to HSLA while keeping alpha transparency." convertFn={rgbaToHsla} exampleInput={example} colorPreview="#ff0044" />
}
