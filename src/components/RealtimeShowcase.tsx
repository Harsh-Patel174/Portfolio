import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { ProjectSchematic } from './CardSchematics'
import { DotChevronRight } from './DotIcons'

interface RealtimeShowcaseProps {
  onSelectProject: (project: ProjectItem) => void
}

export function RealtimeShowcase({ onSelectProject }: RealtimeShowcaseProps) {
  const collab = PROJECTS[3]
  const gtavi = PROJECTS[4]
  const ping = PROJECTS[5]

  return (
    <section id="realtime" className="mt-24 px-2 md:mt-36">
      {/* Header */}
      <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
        <div data-gsap="reveal" className="col-span-6 px-2 md:col-span-10 md:col-start-2 md:px-0">
          <h2 className="font-editorial text-3xl font-normal text-[#0a0a0a] md:text-[3rem]">
            Workspaces &amp; interactive motion
          </h2>
          <p className="mt-2 max-w-[540px] text-base text-neutral-600">
            Beyond dashboards — collaborative team productivity suites, 60fps GSAP motion choreography, and utility web apps.
          </p>
        </div>
      </div>

      {/* 6+6 Balanced Split (GTA VI + Ping Chat) + Full-Span Collab Card Below */}
      <div className="mt-8 md:mt-10 md:grid md:grid-cols-12 md:gap-2">
        <div
          data-gsap="stagger-group"
          className="card-dim-group grid grid-cols-1 gap-8 px-2 md:col-span-10 md:col-start-2 md:grid-cols-2 md:gap-x-4 md:gap-y-10 md:px-0"
        >
          {[gtavi, ping].map((project) => (
            <button
              key={project.id}
              type="button"
              data-card="true"
              data-gsap-item="true"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col text-left transition-opacity duration-300"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-black/[0.04]">
                <ProjectSchematic type={project.schematic} />
              </div>

              <h3 className="mt-4 font-editorial text-2xl font-normal text-[#0a0a0a] md:text-[1.75rem]">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{project.tagline}</p>

              <div className="mt-3 flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]">
                <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                  INSPECT BUILD
                </span>
                <DotChevronRight size={14} />
              </div>
            </button>
          ))}

          {/* Collab Card below Ping Chat and GTA VI Animated Landing */}
          <button
            type="button"
            data-card="true"
            data-gsap-item="true"
            onClick={() => onSelectProject(collab)}
            className="group flex flex-col text-left transition-opacity duration-300 md:col-span-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-black/[0.04] md:aspect-[24/11]">
              <ProjectSchematic type={collab.schematic} />
            </div>

            <h3 className="mt-4 font-editorial text-2xl font-normal text-[#0a0a0a] md:text-[1.75rem]">
              {collab.title}
            </h3>
            <p className="mt-1 text-sm text-neutral-600">{collab.tagline}</p>

            <div className="mt-3 flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]">
              <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                INSPECT BUILD
              </span>
              <DotChevronRight size={14} />
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
