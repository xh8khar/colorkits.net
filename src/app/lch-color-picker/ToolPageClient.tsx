'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="LCH Color Picker" description="Pick LCH color values with an interactive color picker." mode="lch" />
  )
}
