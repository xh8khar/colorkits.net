'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { oklabToOklch } from '@/lib/converters'

const example = 'oklab(0.5, 0.3, 0.1)'

export default function ToolPageClient() {
  return <ColorConverterTool title="OKLab to OKLCH" description="Convert OKLab colors to OKLCH lightness, chroma and hue values." convertFn={oklabToOklch} exampleInput={example} colorPreview="#ff0044" />
}
