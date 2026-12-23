'use client'
import ColorReferenceTool from '@/components/tools/ColorReferenceTool'

export default function ToolPageClient() {
  return (
    <ColorReferenceTool title="Pantone Finder" description="Find Pantone colors and match them to digital color values." referenceType="pantone" />
  )
}
