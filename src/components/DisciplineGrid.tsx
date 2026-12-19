import { useState } from 'react'
import { DISCIPLINES, type DisciplineItem } from '../data/portfolioData'
import { DisciplineSchematic } from './CardSchematics'
import { DotChevronRight, DotClose } from './DotIcons'

export function DisciplineGrid() {
  const [selected, setSelected] = useState<DisciplineItem | null>(null)

  return (
    <section id="skills" className="mt-24 px-2 md:mt-36">
      <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
        <div data-gsap="reveal" className="col-span-6 text-center md:col-span-10 md:col-start-2">
          <h2 className="font-editorial text-3xl leading-tight font-normal text-[#0a0a0a] md:text-[3rem]">
            Crafted by discipline
          </h2>
        </div>
      </div>

      {/* 3 Equal Square Cards — Desktop 10 center cols, Mobile horizontal snap rail */}
      <div className="mt-8 md:mt-12 md:grid md:grid-cols-12 md:gap-2">
        <div
          data-gsap="stagger-group"
          className="card-dim-group hide-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 md:col-span-10 md:col-start-2 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0"
        >
          {DISCIPLINES.map((item) => (
            <button
              key={item.id}
              type="button"
              data-card="true"
              data-gsap-item="true"
              onClick={() => setSelected(item)}
              className="group flex w-[72vw] shrink-0 snap-start flex-col text-left transition-opacity duration-300 md:w-auto"
            >
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-black/[0.05]">
                <DisciplineSchematic type={item.schematic} />
              </div>

              <div className="mt-3 flex items-center gap-1.5 font-tech text-xs text-[#0a0a0a]">
                <span className="underline decoration-black/40 underline-offset-4 group-hover:decoration-black">
                  {item.label}
                </span>
                <DotChevronRight size={14} />
              </div>
              <p className="mt-1 text-xs text-neutral-600">{item.highlight}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Inline Spec Sheet Drawer when a Discipline is selected */}
      {selected && (
        <div className="mt-6 grid grid-cols-6 gap-2 md:grid-cols-12">
          <div className="frost-white-intense col-span-6 rounded-lg border border-black/10 p-6 md:col-span-10 md:col-start-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-ndot text-xs tracking-wider text-neutral-500">
                  DISCIPLINE SPEC // {selected.label}
                </p>
                <h3 className="mt-1 font-editorial text-2xl text-[#0a0a0a]">{selected.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close discipline specification"
                className="flex size-8 items-center justify-center rounded bg-black/5 text-[#0a0a0a] hover:bg-black/10"
              >
                <DotClose size={16} />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selected.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded bg-[#0a0a0a] px-3 py-1.5 font-tech text-[11px] text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
