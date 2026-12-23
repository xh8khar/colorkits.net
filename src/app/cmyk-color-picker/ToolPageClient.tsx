'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="CMYK Color Picker" description="Pick CMYK colors for print design with an interactive picker." mode="cmyk" />
  )
}
