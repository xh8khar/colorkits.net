'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslaToHsl } from '@/lib/converters'

const example = 'hsla(348, 100%, 50%, 0.8)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSLA to HSL" description="Convert HSLA colors to HSL by removing the alpha channel." convertFn={hslaToHsl} exampleInput={example} colorPreview="#ff0044" />
}
