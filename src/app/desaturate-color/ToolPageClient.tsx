'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Desaturate Color" description="Convert colors to desaturated with adjustable intensity." adjustmentType="desaturate" />
  )
}
