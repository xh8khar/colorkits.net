'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Blend Mode Simulator" description="Simulate color vision deficiencies to design for accessibility." adjustmentType="blend" />
  )
}
