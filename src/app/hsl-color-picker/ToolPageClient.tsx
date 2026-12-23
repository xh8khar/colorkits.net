'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="HSL Color Picker" description="Pick HSL colors with an interactive color picker." mode="hsl" />
  )
}
