import Link from 'next/link'
import type { FootballTeam } from '@/lib/teamData'
import { teamImageUrl } from '@/lib/teamData'
import type { CricketTeam } from '@/lib/cricketData'
import { cricketImageUrl } from '@/lib/cricketData'
import { cricketColorPageName } from '@/lib/cricketSlugs'
import { buildTeamColorCodes, buildTeamCssVariables, buildTeamFaq, teamCssPrefix } from '@/lib/teamColors'
import ImageColorWorkbench from './ImageColorWorkbench'
import { CodeBlock, ColorCodeCard, DetailHero, FaqAccordion } from './ReferenceUi'

interface TeamColorPageProps {
  team: FootballTeam | CricketTeam
  related: (FootballTeam | CricketTeam)[]
  sport?: 'football' | 'cricket'
}

export default function TeamColorPage({ team, related, sport = 'football' }: TeamColorPageProps) {
  const isCricket = sport === 'cricket'
  const media = isCricket ? 'logo' : 'crest'
  const mediaLabel = isCricket ? 'Cricket Team' : 'Football Club'
  const pageName = isCricket ? cricketColorPageName(team.name) : `${team.name} Color Codes`
  const hubHref = isCricket ? '/cricket-team-colors/' : '/football-team-colors/'
  const hubLabel = isCricket ? 'Cricket Team Colors' : 'Football Team Colors'
  const relatedHubLabel = isCricket ? 'View all cricket teams' : 'View all football teams'
  const imageUrl = isCricket ? cricketImageUrl(team.id) : teamImageUrl(team.id)
  const relatedImageUrl = (id: string) => (isCricket ? cricketImageUrl(id) : teamImageUrl(id))
  const codes = buildTeamColorCodes(team)
  const cssVars = buildTeamCssVariables(team)
  const faq = buildTeamFaq(team, codes, media)
  const hexList = team.colors.map(color => color.hex).join(', ')
  const colorCount = team.colors.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500 dark:text-slate-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-rose-500 transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</li>
          <li><Link href={hubHref} className="hover:text-rose-500 transition-colors">{hubLabel}</Link></li>
          <li aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</li>
          <li>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-medium text-slate-700 dark:text-slate-200">
              {pageName}
            </span>
          </li>
        </ol>
      </nav>

      <DetailHero
        eyebrow={`${mediaLabel} · Color Codes`}
        title={pageName}
        accent="rose"
        colors={team.colors}
        hexList={hexList}
        cssVars={cssVars}
        description={
          <>
            The {team.name} {media} uses {colorCount} primary color{colorCount === 1 ? '' : 's'}:{' '}
            <strong className="font-semibold text-white">{hexList}</strong>. Find exact HEX, RGB, HSL, HSV and
            CMYK values below, sample any pixel straight from the {media}, or copy ready-made CSS variables for
            your project.
          </>
        }
      />

      <section className="mt-8 mb-12">
        <ImageColorWorkbench
          key={team.id}
          imageUrl={imageUrl}
          imageAlt={`${team.name} ${media}`}
          title={`Sample Any Color from the ${team.name} ${isCricket ? 'Logo' : 'Crest'}`}
          description={`Click or drag anywhere on the team ${media} to sample the exact pixel color — including badge details, outlines and gradients.`}
          colors={team.colors}
          media="crest"
          cssPrefix={teamCssPrefix(team).replace(/^--/, '')}
          action={
            <Link
              href={hubHref}
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
            >
              ← {isCricket ? 'All cricket teams' : 'All football teams'}
            </Link>
          }
          hint={`Sampled directly from the ${team.name} ${media}. Need a shade that is not in the palette? Pick any pixel above and copy its HEX, RGB or HSL value.`}
        />
      </section>

      <section className="mb-12">
        <div className="mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">Color Values</span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{pageName}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Exact color values extracted from the {team.name} {media} — click any value to copy it.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {codes.map(code => (
            <ColorCodeCard
              key={code.hex}
              name={code.name}
              hex={code.hex}
              rows={[
                { label: 'RGB', value: code.rgb },
                { label: 'HSL', value: code.hsl },
                { label: 'HSV', value: code.hsv },
                { label: 'CMYK', value: code.cmyk },
              ]}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <CodeBlock
          title={`${team.name} Colors CSS`}
          filename={`${team.slug}.css`}
          language="css"
          code={cssVars}
        />
      </section>

      <section className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">Overview</span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">About {team.name} Colors</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              The {team.name} {media} features {colorCount} primary color{colorCount === 1 ? '' : 's'}:{' '}
              {team.colors.map((color, i) => (
                <span key={color.hex}>
                  {i > 0 && (i === colorCount - 1 ? ' and ' : ', ')}
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">{color.name}</strong> ({color.hex})
                </span>
              ))}
              . The palette above is extracted directly from the {team.name} {isCricket ? 'logo' : 'crest'} artwork, so the HEX, RGB, HSL,
              HSV and CMYK values match the source image shown on this page.
            </p>
            <p>
              Use these {team.name} color codes for fan projects, web design, UI themes, matchday graphics,
              presentations or print work. For CSS, copy the custom properties block above and reference each
              color with{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-rose-600 dark:text-rose-400">var({teamCssPrefix(team)}-…)</code>.
              Need a shade that is not in the palette? Sample any pixel from the {media} above, then copy the
              picked HEX, RGB or HSL value.
            </p>
            <p>
              Looking for another {isCricket ? 'team' : 'club'}?{' '}
              <Link href={hubHref} className="text-rose-500 hover:underline font-medium">
                Browse all {isCricket ? 'cricket' : 'football'} team colors
              </Link>{' '}
              on one page with the interactive {media} color picker.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">FAQ</span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">{team.name} Colors — FAQ</h2>
          <FaqAccordion items={faq} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">Keep exploring</span>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Related {isCricket ? 'Cricket' : 'Football'} Team Colors</h2>
            </div>
            <Link
              href={hubHref}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
            >
              {relatedHubLabel} →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {related.map(item => (
              <Link
                key={item.id}
                href={`/${item.slug}/`}
                prefetch={false}
                className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/60 p-4 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={relatedImageUrl(item.id)}
                    alt={`${item.name} ${media}`}
                    loading="lazy"
                    decoding="async"
                    width={192}
                    height={192}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <span className="block truncate text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-rose-500 transition-colors">
                    {item.name}
                  </span>
                  <span className="mt-1.5 flex items-center gap-1">
                    {item.colors.slice(0, 5).map(color => (
                      <span
                        key={color.hex}
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10 dark:ring-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
