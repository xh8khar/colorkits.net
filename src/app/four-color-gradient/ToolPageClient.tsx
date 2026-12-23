'use client'
import GradientGeneratorTool from '@/components/tools/GradientGeneratorTool'

export default function ToolPageClient() {
  return (
    <GradientGeneratorTool title="Four Color Gradient" description="Generate gradients using four colors for complex color transitions." gradientType="four-color" />
  )
}
