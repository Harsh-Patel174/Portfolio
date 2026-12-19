import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { ProjectSchematic } from './CardSchematics'
import { DotChevronRight, DotExternalIcon } from './DotIcons'

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const aquapay = PROJECTS[0]
  const ems = PROJECTS[1]
  const gitcrawler = PROJECTS[2]

  return (
    <section id="work" className="mt-24 px-2 md:mt-36">
      {/* Header Row */}
      <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
        <div data-gsap="reveal" className="col-span-6 px-2 md:col-span-10 md:col-start-2 md:px-0">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-ndot text-xs tracking-wider text-neutral-500">
                FEATURED ARCHITECTURE
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-normal text-[#0a0a0a] md:text-[3rem]">
                Selected builds.
              </h2>
            </div>
            <p className="max-w-[320px] text-sm text-neutral-600">
              Production internship modules and full-stack React applications shipped with clean state and API contracts.
            </p>
          </div>
        </div>
      </div>

      {/* Asymmetric 12-Col Layout (col-span-5 row-span-2 left + 2 stacked right) */}
      <div className="mt-8 md:mt-12 md:grid md:grid-cols-12 md:gap-2">
        <div
          data-gsap="stagger-group"
          className="card-dim-group hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-2 md:col-span-10 md:col-start-2 md:grid md:grid-cols-10 md:grid-rows-2 md:gap-4 md:overflow-visible md:px-0"
        >
          {/* Large Left Anchor Card — AquaPay */}
          <button
            type="button"
            data-card="true"
            data-gsap-item="true"
            onClick={() => onSelectProject(aquapay)}
            className="group flex w-[82vw] shrink-0 snap-start flex-col text-left transition-opacity duration-300 md:col-span-5 md:row-span-2 md:w-auto"
          >
            <div className="flex aspect-[4/3] w-full flex-1 flex-col justify-between overflow-hidden rounded-lg bg-black/[0.04] md:aspect-auto md:min-h-[420px]">
              <div className="flex shrink-0 items-center justify-between px-3 pt-3">
                <span className="font-ndot text-xs text-neutral-600">{aquapay.code}</span>
                <span className="font-tech text-[10px] text-neutral-500">{aquapay.context}</span>
              </div>
              <div className="min-h-0 flex-1">
                <ProjectSchematic type={aquapay.schematic} />
              </div>
              <div className="flex shrink-0 flex-wrap gap-1.5 px-3 pb-3">
                {aquapay.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-white/90 px-2 py-1 font-tech text-[10px] text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]">
                <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                  {aquapay.shortLabel}
                </span>
                <DotChevronRight size={14} />
              </div>
              <span className="font-tech text-[10px] text-neutral-500">NIXAFIN INTERNSHIP</span>
            </div>
            <p className="mt-1 text-sm text-neutral-600">{aquapay.tagline}</p>
          </button>

          {/* Top-Right Wide Card — EMS */}
          <button
            type="button"
            data-card="true"
            data-gsap-item="true"
            onClick={() => onSelectProject(ems)}
            className="group flex w-[82vw] shrink-0 snap-start flex-col text-left transition-opacity duration-300 md:col-span-5 md:w-auto"
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg bg-black/[0.04] md:aspect-[16/10]">
              <div className="flex shrink-0 items-center justify-between px-3 pt-2.5">
                <span className="font-ndot text-xs text-neutral-600">{ems.code}</span>
                <span className="font-tech text-[10px] text-neutral-500">REACT CONTEXT</span>
              </div>
              <div className="min-h-0 flex-1">
                <ProjectSchematic type={ems.schematic} />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]">
              <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                {ems.shortLabel}
              </span>
              <DotChevronRight size={14} />
            </div>
            <p className="mt-1 text-sm text-neutral-600">{ems.tagline}</p>
          </button>

          {/* Bottom-Right Compact Card — GitCrawler */}
          <div
            data-card="true"
            data-gsap-item="true"
            className="group flex w-[82vw] shrink-0 snap-start flex-col text-left transition-opacity duration-300 md:col-span-5 md:w-auto"
          >
            <button
              type="button"
              onClick={() => onSelectProject(gitcrawler)}
              className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg bg-black/[0.04] text-left md:aspect-[16/10]"
              aria-label={`Inspect ${gitcrawler.title}`}
            >
              <div className="flex w-full shrink-0 items-center justify-between px-3 pt-2.5">
                <span className="font-ndot text-xs text-neutral-600">{gitcrawler.code}</span>
                <span className="font-tech text-[10px] text-neutral-500">GITHUB REST API</span>
              </div>
              <div className="min-h-0 w-full flex-1">
                <ProjectSchematic type={gitcrawler.schematic} />
              </div>
            </button>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(gitcrawler)}
                className="flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]"
              >
                <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                  {gitcrawler.shortLabel}
                </span>
                <DotChevronRight size={14} />
              </button>

              {gitcrawler.liveUrl && (
                <a
                  href={gitcrawler.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                >
                  <span className="size-1.5 rounded-full bg-[#d71921]" aria-hidden="true" />
                  <span>LIVE</span>
                  <DotExternalIcon size={11} />
                </a>
              )}
            </div>
            <p className="mt-1 text-sm text-neutral-600">{gitcrawler.tagline}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
