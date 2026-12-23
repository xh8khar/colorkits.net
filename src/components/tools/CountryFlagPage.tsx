import Link from 'next/link'
import type { FlagCountry } from '@/lib/flagData'
import { flagImageUrl } from '@/lib/flagData'
import { buildFlagColorCodes, buildFlagCssVariables, buildFlagFaq } from '@/lib/flagColors'
import { flagCountryPath } from '@/lib/flagSlugs'
import ImageColorWorkbench from './ImageColorWorkbench'
import { CodeBlock, ColorCodeCard, DetailHero, FaqAccordion } from './ReferenceUi'

interface CountryFlagPageProps {
  country: FlagCountry
  related: FlagCountry[]
}

export default function CountryFlagPage({ country, related }: CountryFlagPageProps) {
  const codes = buildFlagColorCodes(country)
  const cssVars = buildFlagCssVariables(country)
  const faq = buildFlagFaq(country, codes)
  const hexList = country.colors.map(color => color.hex).join(', ')
  const colorCount = country.colors.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500 dark:text-slate-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-rose-500 transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</li>
          <li><Link href="/country-flag-colors/" className="hover:text-rose-500 transition-colors">Country Flag Colors</Link></li>
          <li aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</li>
          <li>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-medium text-slate-700 dark:text-slate-200">
              {country.name} Flag Colors &amp; Codes
            </span>
          </li>
        </ol>
      </nav>

      <DetailHero
        eyebrow="Country Flag · Color Codes"
        title={`${country.name} Flag Colors & Codes`}
        accent="indigo"
        colors={country.colors}
        hexList={hexList}
        cssVars={cssVars}
        description={
          <>
            The {country.name} flag comes down to {colorCount} main color{colorCount === 1 ? '' : 's'} —{' '}
            <strong className="font-semibold text-white">{hexList}</strong>. Below you'll find the full HEX,
            RGB, HSL, HSV and CMYK values. Or skip the list and pick any pixel straight from the flag above.
          </>
        }
      />

      <section className="mt-8 mb-12">
        <ImageColorWorkbench
          key={country.id}
          imageUrl={flagImageUrl(country.id)}
          imageAlt={`Flag of ${country.name}`}
          title={`Sample Any Color from the ${country.name} Flag`}
          description="Click or drag anywhere on the flag to sample the exact pixel color. HEX, RGB and HSL update as you move."
          colors={country.colors}
          media="flag"
          cssPrefix={`flag-${country.id}`}
          action={
            <Link
              href="/country-flag-colors/"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
            >
              ← All country flags
            </Link>
          }
          hint={`These swatches come straight from the ${country.name} flag image above. After a shade that isn't listed? Pick any pixel and copy its HEX, RGB or HSL.`}
        />
      </section>

      <section className="mb-12">
        <div className="mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">Color Values</span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{country.name} Flag Color Codes</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Every color on the {country.name} flag, with exact values. Click any one to copy it.</p>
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
          title={`${country.name} Flag Colors CSS`}
          filename={`${country.id}.css`}
          language="css"
          code={cssVars}
        />
      </section>

      <section className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-5 sm:p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">Overview</span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">About {country.name} Flag Colors</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              The flag of {country.name} features {colorCount} primary color{colorCount === 1 ? '' : 's'}:{' '}
              {country.colors.map((color, i) => (
                <span key={color.hex}>
                  {i > 0 && (i === colorCount - 1 ? ' and ' : ', ')}
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">{color.name}</strong> ({color.hex})
                </span>
              ))}
              . The palette above is extracted directly from the official {country.name} flag artwork, so the
              HEX, RGB, HSL, HSV and CMYK values match the source image you see on this page.
            </p>
            <p>
              Use these {country.name} flag color codes for web design, UI themes, branding, presentations,
              classroom projects or print work. For CSS, copy the custom properties block above and reference
              each color with{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-rose-600 dark:text-rose-400">var(--flag-{country.id.replace(/_/g, '-')}-…)</code>.
              After a shade that isn't listed? Pick any pixel from the flag above, then copy the HEX, RGB or HSL
              value.
            </p>
            <p>
              Want to compare with a neighbor?{' '}
              <Link href="/country-flag-colors/" className="text-rose-500 hover:underline font-medium">
                Browse all country flag colors
              </Link>{' '}
              on one page with the interactive flag color picker.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">FAQ</span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">{country.name} flag colors: quick answers</h2>
          <FaqAccordion items={faq} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">Keep exploring</span>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Related Flag Colors</h2>
            </div>
            <Link
              href="/country-flag-colors/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
            >
              View all flags →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {related.map(item => (
              <Link
                key={item.id}
                href={flagCountryPath(item.id)}
                prefetch={false}
                className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="aspect-[3/2] bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/60 p-3 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={flagImageUrl(item.id)}
                    alt={`Flag of ${item.name}`}
                    loading="lazy"
                    decoding="async"
                    width={300}
                    height={200}
                    className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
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
