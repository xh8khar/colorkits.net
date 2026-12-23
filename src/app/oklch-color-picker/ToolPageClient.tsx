'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="OKLCH Color Picker" description="Pick OKLCH color values with an interactive color picker." mode="oklch" />
  )
}
