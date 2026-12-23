'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="RGB Color Picker" description="Pick RGB colors with an interactive color picker." mode="rgb" />
  )
}
