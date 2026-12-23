'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="HWB Color Picker" description="Pick HWB colors with an interactive color picker." mode="hwb" />
  )
}
