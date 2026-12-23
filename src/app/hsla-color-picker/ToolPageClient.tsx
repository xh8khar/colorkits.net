'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="HSLA Color Picker" description="Pick HSLA colors with alpha channel support." mode="hsla" />
  )
}
