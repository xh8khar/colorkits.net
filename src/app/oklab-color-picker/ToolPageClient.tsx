'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="OKLab Color Picker" description="Pick OKLab color space values with an interactive picker." mode="oklab" />
  )
}
