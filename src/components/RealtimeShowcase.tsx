import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { ProjectSchematic } from './CardSchematics'
import { DotChevronRight, DotExternalIcon } from './DotIcons'

interface RealtimeShowcaseProps {
  onSelectProject: (project: ProjectItem) => void
}

export function RealtimeShowcase({ onSelectProject }: RealtimeShowcaseProps) {
  const gtavi = PROJECTS.find((p) => p.id === 'gtavi-landing') ?? PROJECTS[0]
  const ping = PROJECTS.find((p) => p.id === 'ping') ?? PROJECTS[0]

  return (
    <section id="realtime" className="mt-24 px-2 md:mt-36">
      {/* Header */}
      <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
        <div data-gsap="reveal" className="col-span-6 px-2 md:col-span-10 md:col-start-2 md:px-0">
          <h2 className="font-editorial text-3xl font-normal text-[#0a0a0a] md:text-[3rem]">
            Interactive motion &amp; real-time apps
          </h2>
          <p className="mt-2 max-w-[540px] text-base text-neutral-600">
            Beyond dashboards — 60fps GSAP motion choreography and instant room-based web
            communication utilities.
          </p>
        </div>
      </div>

      {/* 6+6 Balanced Split (GTA VI + Ping Chat) */}
      <div className="mt-8 md:mt-10 md:grid md:grid-cols-12 md:gap-2">
        <div
          data-gsap="stagger-group"
          className="card-dim-group grid grid-cols-1 gap-8 px-2 md:col-span-10 md:col-start-2 md:grid-cols-2 md:gap-6 md:px-0"
        >
          {[gtavi, ping].map((project) => (
            <div
              key={project.id}
              data-card="true"
              data-gsap-item="true"
              className="group flex flex-col text-left transition-opacity duration-300"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title}`}
                className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-black/[0.04] text-left"
              >
                <ProjectSchematic type={project.schematic} />
              </button>

              <h3 className="mt-4 font-editorial text-2xl font-normal text-[#0a0a0a] md:text-[1.75rem]">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{project.tagline}</p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]"
                >
                  <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                    INSPECT BUILD
                  </span>
                  <DotChevronRight size={14} />
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                  >
                    <span className="size-1.5 rounded-full bg-[#d71921]" aria-hidden="true" />
                    <span>LIVE DEMO</span>
                    <DotExternalIcon size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
