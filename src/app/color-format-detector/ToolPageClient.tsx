'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { colorFormatDetector } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="Color Format Detector" description="Analyze and detect colors in images and designs." exampleInput={example} mode="detect" />
  )
}
