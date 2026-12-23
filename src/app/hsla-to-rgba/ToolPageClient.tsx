'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslaToRgba } from '@/lib/converters'

const example = 'hsla(348, 100%, 50%, 0.8)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSLA to RGBA" description="Convert HSLA colors to RGBA for canvas and CSS workflows." convertFn={hslaToRgba} exampleInput={example} colorPreview="#ff0044" />
}
