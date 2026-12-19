import { useState } from 'react'
import { DISCIPLINES, type DisciplineItem } from '../data/portfolioData'
import { DisciplineSchematic } from './CardSchematics'
import { DotChevronRight, DotClose } from './DotIcons'

const APPLIED_BUILDS: Record<DisciplineItem['id'], string[]> = {
  frontend: ['AquaPay', 'EMS System', 'GitCrawler'],
  uiux: ['GTA VI Animated Landing', 'NixaFin Design System', 'Portfolio'],
  backend: ['Ping Chat', 'Collab', 'REST API Layer'],
}

export function DisciplineGrid() {
  const [selected, setSelected] = useState<DisciplineItem | null>(null)

  const toggleSelect = (item: DisciplineItem) => {
    setSelected((prev) => (prev?.id === item.id ? null : item))
  }

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden border-t border-black/[0.06] bg-[#efefef] py-16 text-[#0a0a0a] md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        {/* Top Metadata Strip */}
        <div
          data-gsap="reveal"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#0a0a0a] uppercase">
              TECHNICAL STACK
            </span>
          </span>

          <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-500 uppercase">
            03 CORE DISCIPLINES // MERN · UI · APIS
          </span>
        </div>

        {/* Split Editorial Heading */}
        <div
          data-gsap="reveal"
          className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <h2 className="font-editorial text-4xl leading-[1.06] font-normal text-[#0a0a0a] sm:text-[2.75rem] lg:text-[3.2rem]">
            Crafted by <span className="italic">discipline.</span>
          </h2>

          <p className="max-w-[440px] font-sans text-sm leading-relaxed text-neutral-600 md:text-[15px]">
            Full-stack engineering across MongoDB, Express.js, React, Node.js, Tailwind CSS, and
            Framer Motion—structured for speed and clean maintainability.
          </p>
        </div>

        {/* 3 Hardware Spec Cards */}
        <div
          data-gsap="stagger-group"
          className="card-dim-group mt-9 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {DISCIPLINES.map((item, idx) => {
            const isActive = selected?.id === item.id
            const indexCode = `0${idx + 1}`
            return (
              <button
                key={item.id}
                type="button"
                data-card="true"
                data-gsap-item="true"
                aria-expanded={isActive}
                onClick={() => toggleSelect(item)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#0a0a0a] bg-white shadow-[0_14px_34px_rgba(0,0,0,0.08)]'
                    : 'border-black/[0.08] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:border-black/25'
                }`}
              >
                <div>
                  {/* Card Top Index Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                      {indexCode} // {item.label}
                    </span>
                    <span
                      className={`size-2 rounded-full transition-colors ${
                        isActive ? 'bg-[#d71921]' : 'bg-neutral-300 group-hover:bg-neutral-500'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Compact Hardware Preview Well */}
                  <div
                    className="mt-4 h-[132px] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-[#ececef]"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(10, 10, 10, 0.08) 1px, transparent 1px)',
                      backgroundSize: '12px 12px',
                    }}
                  >
                    <DisciplineSchematic type={item.schematic} />
                  </div>

                  {/* Title & Concise Summary */}
                  <h3 className="mt-5 font-editorial text-[1.55rem] leading-[1.12] font-normal text-[#0a0a0a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-neutral-600">
                    {item.subtitle}
                  </p>

                  {/* Visible Stack Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-black/10 bg-[#f8f8f9] px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-neutral-800 uppercase"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Row */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-dashed border-black/10 pt-3.5">
                  <span className="font-mono text-[10px] tracking-[0.05em] text-neutral-500 uppercase">
                    {item.highlight}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[#0a0a0a] uppercase">
                    <span>{isActive ? 'ACTIVE' : 'SPEC'}</span>
                    <DotChevronRight size={13} />
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Inline Dark Hardware Spec Panel when a Discipline is selected */}
        {selected && (
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0b0b0c] p-6 text-white shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
                  <p className="font-mono text-[11px] tracking-[0.08em] text-neutral-400 uppercase">
                    DISCIPLINE SPEC // {selected.label}
                  </p>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-normal text-white sm:text-[1.85rem]">
                  {selected.title}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close discipline specification"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15"
              >
                <DotClose size={15} />
              </button>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/15 bg-white/[0.07] px-3 py-1.5 font-mono text-[11px] tracking-[0.05em] text-white uppercase"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.06em] text-neutral-400 uppercase">
                <span>APPLIED IN:</span>
                {(APPLIED_BUILDS[selected.id] ?? []).map((build) => (
                  <span
                    key={build}
                    className="rounded bg-white/10 px-2.5 py-1 text-white/90"
                  >
                    {build}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
