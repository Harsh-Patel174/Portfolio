import { PROFILE } from '../data/portfolioData'
import { DotChevronRight } from './DotIcons'

interface ExperienceBandProps {
  onOpenResume: () => void
}

const EXPERIENCE_PILLARS = [
  {
    code: '01 // UI & SYSTEMS',
    title: 'Full-Stack Interfaces',
    description:
      'Developing end-to-end application interfaces and connected product flows across client and server.',
  },
  {
    code: '02 // BACKEND SYNC',
    title: 'REST API Integration',
    description:
      'Integrating APIs and handling frontend requests and responses to communicate with backend services.',
  },
  {
    code: '03 // ARCHITECTURE',
    title: 'Structured Workflows',
    description:
      'Building responsive layouts and implementing structured application workflows.',
  },
]

const STACK_CHIPS = ['MERN', 'REACT.JS', 'TYPESCRIPT', 'TAILWIND', 'FRAMER', 'REST APIS']

export function ExperienceBand({ onOpenResume }: ExperienceBandProps) {
  const exp = PROFILE.experience[0]

  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden bg-[#f8f8f9] py-14 text-[#0a0a0a] md:py-20"
      style={{
        backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        {/* Top Metadata Strip */}
        <div
          data-gsap="reveal"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
              <span className="font-tech text-[11px] text-[#0a0a0a]">{exp.eyebrow}</span>
            </span>
            <span className="font-tech text-[11px] text-neutral-400">EXPERIENCE // 01</span>
          </div>

          <span className="font-tech text-[11px] text-neutral-400">
            VADODARA, IN · PRODUCTION INTERNSHIP
          </span>
        </div>

        {/* 12-Column Asymmetric Content Split */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
          {/* Left Spec Card + Full-Width Resume CTA (4 cols) */}
          <div data-gsap="reveal" className="md:col-span-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)]">
              <div className="border-b border-dashed border-black/10 pb-4">
                <p className="font-mono text-[11px] font-normal tracking-[0.08em] text-neutral-500 uppercase">
                  ROLE
                </p>
                <p className="mt-1.5 font-sans text-[17px] leading-snug font-medium tracking-[-0.015em] text-[#0a0a0a]">
                  Full-Stack Developer Intern
                </p>
              </div>

              <div className="border-b border-dashed border-black/10 py-4">
                <p className="font-mono text-[11px] font-normal tracking-[0.08em] text-neutral-500 uppercase">
                  DEGREE
                </p>
                <p className="mt-1.5 font-sans text-[17px] leading-snug font-medium tracking-[-0.015em] text-[#0a0a0a]">
                  BCA Honours · 2027
                </p>
              </div>

              <div className="border-b border-dashed border-black/10 py-4">
                <p className="font-mono text-[11px] font-normal tracking-[0.08em] text-neutral-500 uppercase">
                  INSTITUTION
                </p>
                <p className="mt-1.5 font-sans text-[17px] leading-snug font-medium tracking-[-0.015em] text-[#0a0a0a]">
                  Parul University
                </p>
              </div>

              <div className="pt-4">
                <p className="font-mono text-[11px] font-normal tracking-[0.08em] text-neutral-500 uppercase">
                  CORE STACK
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {STACK_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-md border border-black/12 bg-[#f8f8f9] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-neutral-800 uppercase"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="mt-4 flex h-12 w-full items-center justify-between rounded-lg bg-[#0a0a0a] px-4 text-white transition-opacity hover:opacity-85"
            >
              <span className="inline-flex items-center gap-2.5 font-tech text-xs">
                <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
                <span>VIEW FULL RESUME</span>
              </span>
              <DotChevronRight size={16} />
            </button>
          </div>

          {/* Right Editorial Narrative + 3 Deliverable Cards (8 cols) */}
          <div className="md:col-span-8">
            <div data-gsap="reveal">
              <h2 className="font-editorial text-4xl leading-[1.06] font-normal text-[#0a0a0a] sm:text-[2.75rem] lg:text-[3.2rem]">
                Engineering responsive payment &amp; product workflows at{' '}
                <span className="italic">NixaFin.</span>
              </h2>

              <p className="mt-5 max-w-[640px] text-base leading-relaxed text-neutral-600">
                {exp.description}
              </p>
            </div>

            <div
              data-gsap="stagger-group"
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  data-gsap-item="true"
                  className="flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] text-neutral-400">{pillar.code}</span>
                    <span className="size-1.5 rounded-full bg-neutral-300" aria-hidden="true" />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[15px] font-semibold text-[#0a0a0a]">{pillar.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
