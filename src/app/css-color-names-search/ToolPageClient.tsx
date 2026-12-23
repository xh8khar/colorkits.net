'use client'
import ColorReferenceTool from '@/components/tools/ColorReferenceTool'

export default function ToolPageClient() {
  return (
    <ColorReferenceTool title="CSS Color Names Search" description="Find the name of any color by its HEX or RGB value." referenceType="css-search" />
  )
}
