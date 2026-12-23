'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Hue Rotator" description="Rotate the hue of any color around the color wheel." adjustmentType="hue-rotate" />
  )
}
