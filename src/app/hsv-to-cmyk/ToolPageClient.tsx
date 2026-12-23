'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hsvToCmyk } from '@/lib/converters'

const example = 'hsv(348, 100%, 100%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSV to CMYK" description="Convert HSV colors to CMYK print values instantly in your browser." convertFn={hsvToCmyk} exampleInput={example} colorPreview="#ff0044" />
}
