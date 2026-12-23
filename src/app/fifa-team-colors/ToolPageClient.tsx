'use client'
import NationalTeamExplorer from '@/components/tools/NationalTeamExplorer'
import { NATIONAL_TEAMS } from '@/lib/nationalTeamData'

const total = NATIONAL_TEAMS.length

export default function ToolPageClient() {
  return (
    <NationalTeamExplorer
      title="FIFA Team Colors"
      description={`${total} national football teams — senior, women’s and youth sides — with logos and colors gathered in one place. Pick pixels from any country’s crest, copy HEX, RGB or HSL, or open a team page for CMYK, CSS and more.`}
    />
  )
}
