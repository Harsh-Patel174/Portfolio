import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { DotChevronRight, DotExternalIcon } from './DotIcons'

interface TelemetryStageProps {
  onOpenConnect?: () => void
}

const CORE_STACK = [
  'MONGODB',
  'EXPRESS.JS',
  'REACT.JS',
  'NODE.JS',
  'TYPESCRIPT',
  'TAILWIND CSS',
  'FRAMER MOTION',
  'REST APIS',
]

export function TelemetryStage({ onOpenConnect }: TelemetryStageProps) {
  const [repoCount, setRepoCount] = useState<number>(15)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let active = true
    fetch(`https://api.github.com/users/${PROFILE.githubHandle}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setRepoCount(data.public_repos)
        }
      })
      .catch(() => {
        // Fallback to verified count 15
      })

    const timer = window.setInterval(() => {
      setTick((t) => (t + 1) % 12)
    }, 850)

    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [])

  return (
    <section className="mt-24 px-2 md:mt-36">
      <div
        data-gsap="stage"
        className="relative flex w-full flex-col justify-between overflow-hidden rounded-lg bg-[#0a0a0a] p-5 text-white md:p-8 lg:p-12"
      >
        {/* Ambient Dot-Matrix Backdrop */}
        <div
          data-gsap="parallax-dots"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-white/[0.04] blur-3xl" />

        {/* Top Telemetry Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-sm bg-[#d71921]" aria-hidden="true" />
            <span className="font-ndot text-sm tracking-wider text-white md:text-base">
              GITHUB // {PROFILE.githubHandle.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded border border-white/15 bg-white/[0.04] px-3 py-1.5 font-tech text-[11px] text-white/85">
            <span className="size-1.5 rounded-full bg-[#ffeb00] animate-pulse-dot" />
            <span>EST. 2025–2027 · VADODARA, IN</span>
          </div>
        </div>

        {/* Main 12-Column Content Grid */}
        <div className="relative z-10 my-8 grid grid-cols-1 items-center gap-8 md:my-10 md:grid-cols-12 md:gap-10">
          {/* Left Editorial Statement + Stack + Clear CTAs */}
          <div className="md:col-span-7">
            <h2 className="font-editorial text-3xl leading-[1.08] font-normal text-white md:text-[2.75rem] lg:text-[3.2rem]">
              From Parul University to live production APIs — building software that feels effortless.
            </h2>

            {/* Clear Stack Badges */}
            <div className="mt-6">
              <p className="mb-2.5 font-tech text-[10px] text-neutral-400">
                PRODUCTION STACK &amp; APIS
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/15 bg-white/[0.06] px-3 py-1.5 font-tech text-[11px] text-white/95"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Clear Prominent Action Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2.5 rounded bg-white px-5 font-tech text-xs text-[#0a0a0a] transition-opacity hover:opacity-85"
              >
                <span>INSPECT GITHUB</span>
                <DotChevronRight size={16} />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2.5 rounded border border-white/25 bg-white/[0.08] px-5 font-tech text-xs text-white transition-colors hover:bg-white/15"
              >
                <span>LINKEDIN</span>
                <DotExternalIcon size={14} />
              </a>

              {onOpenConnect && (
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex h-11 items-center rounded px-3 font-tech text-[11px] text-neutral-400 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  QUICK CONTACT
                </button>
              )}
            </div>
          </div>

          {/* Right High-Legibility Telemetry Spec Panel */}
          <div className="md:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm md:p-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-black/60 p-4">
                  <p className="font-tech text-[10px] text-neutral-400">PUBLIC REPOS</p>
                  <p className="mt-2 font-ndot text-3xl text-white md:text-4xl">{repoCount}</p>
                  <p className="mt-1 font-tech text-[10px] text-neutral-400">VERIFIED GITHUB</p>
                </div>

                <div className="rounded-lg bg-black/60 p-4">
                  <p className="font-tech text-[10px] text-neutral-400">ACADEMIC CGPA</p>
                  <p className="mt-2 whitespace-nowrap font-ndot text-xl text-white sm:text-2xl md:text-3xl">
                    {PROFILE.education.cgpa}
                  </p>
                  <p className="mt-1 font-tech text-[10px] text-neutral-400">PARUL UNIVERSITY</p>
                </div>

                <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-black/60 px-4 py-3.5">
                  <div>
                    <p className="font-tech text-[10px] text-neutral-400">TIMELINE</p>
                    <p className="mt-1 font-ndot text-lg text-[#ffeb00]">EST. 2025–2027</p>
                  </div>
                  <div className="text-right">
                    <p className="font-tech text-[10px] text-neutral-400">DEGREE &amp; ROLE</p>
                    <p className="mt-1 font-tech text-[11px] text-white">
                      BCA HONOURS · NIXAFIN INTERN
                    </p>
                  </div>
                </div>
              </div>

              {/* Integrated Dot-Matrix Signal Equalizer */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-black/40 px-4 py-3">
                <span className="font-tech text-[10px] text-neutral-400">SIGNAL</span>
                <div className="grid grid-cols-12 gap-1.5">
                  {Array.from({ length: 36 }).map((_, i) => {
                    const col = i % 12
                    const row = Math.floor(i / 12)
                    const active = (col + tick) % 3 === row
                    const accent = col === 9 && row === 1
                    return (
                      <span
                        key={i}
                        className={`size-1.5 rounded-full transition-all duration-500 ${
                          accent ? 'bg-[#d71921]' : active ? 'bg-white' : 'bg-white/20'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
