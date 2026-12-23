'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { oklchToOklab } from '@/lib/converters'

const example = 'oklch(0.5, 0.3, 23)'

export default function ToolPageClient() {
  return <ColorConverterTool title="OKLCH to OKLab" description="Convert OKLCH colors to OKLab coordinates for gradients and color math." convertFn={oklchToOklab} exampleInput={example} colorPreview="#ff0044" />
}
