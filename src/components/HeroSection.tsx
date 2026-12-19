import { PROFILE } from '../data/portfolioData'
import { DotChevronRight } from './DotIcons'
import { HeroIdBadge } from './HeroIdBadge'

interface HeroSectionProps {
  onExploreWork: () => void
  onOpenConnect: () => void
}

export function HeroSection({ onExploreWork, onOpenConnect }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#0a0a0a] px-4 pb-8 pt-24 text-white lg:px-8 lg:pb-10 lg:pt-28"
    >
      {/* Subtle architectural background glow + fine dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 45%, rgba(255,255,255,0.06) 0%, rgba(10,10,10,0) 55%), radial-gradient(rgba(255,255,255,0.07) 1.1px, transparent 1.1px)',
          backgroundSize: '100% 100%, 32px 32px',
          backgroundPosition: '0 0, 16px 16px',
        }}
      />

      {/* Main 12-Column Editorial Composition */}
      <div className="relative z-10 my-auto grid grid-cols-6 items-center gap-6 md:grid-cols-12">
        {/* Left Editorial Stack (cols 1-7) */}
        <div className="order-2 col-span-6 flex flex-col items-start md:order-1 md:col-span-7 md:pr-6">
          <div data-gsap="hero-eyebrow" className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/[0.04] px-3 py-1.5">
              <span className="size-2 rounded-sm bg-[#d71921]" aria-hidden="true" />
              <span className="font-ndot text-xs tracking-wider text-white">
                {PROFILE.heroCode}
              </span>
            </span>
            <span className="font-tech text-[11px] text-white/60">
              OPEN TO OPPORTUNITIES · VADODARA, IN
            </span>
          </div>

          <h1
            data-gsap="hero-title"
            className="font-editorial max-w-[720px] text-[2.75rem] leading-[1.02] font-normal text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Full-stack precision for modern <span className="italic text-white/85">web</span>{' '}
            craft.
          </h1>

          <p
            data-gsap="hero-copy"
            className="mt-5 max-w-[540px] text-base leading-relaxed text-neutral-300 md:text-[17px]"
          >
            Full-Stack MERN Developer Intern at{' '}
            <span className="text-white">NixaFin</span>, building end-to-end web applications with
            MongoDB, Express.js, React, Node.js, TypeScript, Tailwind CSS, and Framer Motion.
          </p>

          <div data-gsap="hero-ctas" className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex h-11 items-center gap-2.5 rounded bg-white px-5 font-tech text-xs text-[#0a0a0a] transition-opacity hover:opacity-85"
            >
              <span>EXPLORE WORK</span>
              <DotChevronRight size={16} />
            </button>

            <button
              type="button"
              onClick={onOpenConnect}
              className="inline-flex h-11 items-center gap-2 rounded border border-white/20 bg-white/[0.04] px-5 font-tech text-xs text-white transition-colors hover:bg-white/10"
            >
              <span>QUICK CONNECT</span>
            </button>
          </div>
        </div>

        {/* Right Interactive 3D Hanging ID Card (cols 8-12) */}
        <div data-gsap="hero-portrait" className="order-1 col-span-6 md:order-2 md:col-span-5">
          <HeroIdBadge />
        </div>
      </div>

      {/* Bottom Telemetry Index Strip */}
      <div
        data-gsap="hero-telemetry"
        className="relative z-10 mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 md:grid-cols-4"
      >
        <div>
          <p className="font-tech text-[10px] text-neutral-500">CURRENT ROLE</p>
          <p className="mt-1 font-tech text-xs text-white/90">NIXAFIN · INTERN</p>
        </div>
        <div>
          <p className="font-tech text-[10px] text-neutral-500">CORE STACK</p>
          <p className="mt-1 font-tech text-xs text-white/90">MERN · TAILWIND · FRAMER</p>
        </div>
        <div>
          <p className="font-tech text-[10px] text-neutral-500">EDUCATION</p>
          <p className="mt-1 font-tech text-xs text-white/90">PARUL UNIV · BCA &apos;27</p>
        </div>
        <div>
          <p className="font-tech text-[10px] text-neutral-500">CERTIFICATIONS</p>
          <p className="mt-1 font-tech text-xs text-white/90">AWS ML 97% · LLM 73%</p>
        </div>
      </div>
    </section>
  )
}
