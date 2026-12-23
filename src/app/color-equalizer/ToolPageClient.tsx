'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Color Equalizer" description="Fine-tune individual color channels with an equalizer interface." adjustmentType="equalizer" />
  )
}
