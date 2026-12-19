import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { ambientMusic } from '../utils/ambientMusic'
import {
  DotChevronRight,
  DotExternalIcon,
  DotGridToggleIcon,
  DotPauseIcon,
  DotPlayIcon,
  DotVolumeOffIcon,
  DotVolumeOnIcon,
} from './DotIcons'

interface LabModule {
  index: string
  tab: string
  shortStack: string
  eyebrow: string
  title: string
  detail: string
  pipeline: { step: string; node: string; note: string }[]
  metrics: { label: string; value: string }[]
  repos: { label: string; slug: string }[]
}

const LAB_MODULES: LabModule[] = [
  {
    index: '01',
    tab: 'ARCHITECTURE',
    shortStack: 'REACT · TS',
    eyebrow: 'MODULE 01 // COMPONENT SYSTEMS',
    title: 'Modular React & strict TypeScript.',
    detail:
      'Composable UI primitives, predictable state management, and reusable design tokens built for scale across fintech dashboards and team workspaces.',
    pipeline: [
      { step: '01', node: 'PRIMITIVES', note: 'Headless UI' },
      { step: '02', node: 'DESIGN TOKENS', note: '12-Col Grid' },
      { step: '03', node: 'STRICT TS', note: 'Typed Contracts' },
    ],
    metrics: [
      { label: 'RUNTIME', value: 'REACT 19' },
      { label: 'TYPING', value: 'STRICT TS' },
    ],
    repos: [
      { label: 'AQUAPAY', slug: 'Aquapay' },
      { label: 'COLLAB', slug: 'Collab' },
      { label: 'EMS SYSTEM', slug: 'EMS-Employee-Management-System-' },
    ],
  },
  {
    index: '02',
    tab: 'MOTION & UI',
    shortStack: '60FPS · TOKENS',
    eyebrow: 'MODULE 02 // KINETIC INTERACTION',
    title: 'Tailwind CSS, Framer Motion & GSAP.',
    detail:
      'Architectural 12-column Tailwind CSS layouts paired with Framer Motion micro-interactions, GSAP ScrollTrigger timelines, and responsive surfaces.',
    pipeline: [
      { step: '01', node: 'LENIS SMOOTH', note: 'Inertia Scroll' },
      { step: '02', node: 'GSAP TIMELINE', note: 'ScrollTrigger' },
      { step: '03', node: 'FRAMER MOTION', note: 'Spring States' },
    ],
    metrics: [
      { label: 'STYLING', value: 'TAILWIND CSS' },
      { label: 'MOTION', value: 'FRAMER + GSAP' },
    ],
    repos: [
      { label: 'GTAVI LANDING', slug: 'GTAVI-landing-page' },
      { label: 'HARSH-PATEL174', slug: 'Harsh-Patel174' },
    ],
  },
  {
    index: '03',
    tab: 'MERN & APIS',
    shortStack: 'NODE · SCHEMA',
    eyebrow: 'MODULE 03 // FULL-STACK ARCHITECTURE',
    title: 'MERN stack & clean REST contracts.',
    detail:
      'End-to-end MongoDB, Express.js, React, and Node.js applications with structured request/response lifecycles and resilient fallback states.',
    pipeline: [
      { step: '01', node: 'REACT CLIENT', note: 'Fetch & Cache' },
      { step: '02', node: 'EXPRESS REST', note: 'Node.js API' },
      { step: '03', node: 'MONGODB', note: 'Schema Layer' },
    ],
    metrics: [
      { label: 'STACK', value: 'MERN' },
      { label: 'DATABASE', value: 'MONGODB' },
    ],
    repos: [
      { label: 'GITCRAWLER', slug: 'GitCrawler' },
      { label: 'PING CHAT', slug: 'Ping' },
    ],
  },
]

export function InteractiveLabStage() {
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [gridDensity, setGridDensity] = useState<'fine' | 'coarse'>('fine')

  useEffect(() => {
    return () => {
      ambientMusic.dispose()
    }
  }, [])

  useEffect(() => {
    if (!musicPlaying) return
    const interval = window.setInterval(() => {
      setProgress(ambientMusic.getProgressPercent())
    }, 100)
    return () => window.clearInterval(interval)
  }, [musicPlaying])

  const toggleMusicPlay = () => {
    setMusicPlaying((prev) => {
      const next = !prev
      if (next) {
        if (musicMuted) {
          setMusicMuted(false)
          ambientMusic.setMuted(false)
        }
        ambientMusic.start()
      } else {
        ambientMusic.pause()
      }
      return next
    })
  }

  const toggleMusicMute = () => {
    setMusicMuted((prev) => {
      const next = !prev
      ambientMusic.setMuted(next)
      return next
    })
  }

  const current = LAB_MODULES[activeIndex] ?? LAB_MODULES[0]

  return (
    <section id="lab" className="mt-24 px-2 md:mt-36">
      <div
        data-gsap="stage"
        className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c] p-5 text-white md:p-8 lg:p-11"
      >
        {/* Subtle Dot-Matrix Canvas */}
        <div
          data-gsap="parallax-dots"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: musicPlaying ? 0.34 : 0.18,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.42) 1px, transparent 1px)',
            backgroundSize: gridDensity === 'fine' ? '22px 22px' : '44px 44px',
          }}
        />
        <div className="pointer-events-none absolute -top-28 right-10 size-[380px] rounded-full bg-white/[0.03] blur-3xl" />

        {/* Top Telemetry & Soundtrack Header Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              <span
                className="size-2 rounded-full bg-[#d71921] animate-pulse-dot"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-[0.08em] text-white uppercase">
                SYSTEMS &amp; CRAFT
              </span>
            </span>

            <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-400 uppercase">
              ENGINEERING LAB // {PROFILE.githubHandle.toUpperCase()}
            </span>
          </div>

          {/* Ambient Soundtrack Hardware Capsule */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] text-white/80 uppercase">
              <span
                className={`size-1.5 rounded-full ${
                  musicPlaying && !musicMuted
                    ? 'bg-[#d71921] animate-pulse-dot'
                    : 'bg-white/35'
                }`}
              />
              <span>
                {musicPlaying
                  ? musicMuted
                    ? 'GLYPH 01 · MUTED'
                    : 'PLAYING · GLYPH 01'
                  : 'SOUNDTRACK · GLYPH 01'}
              </span>
            </div>

            <div className="frost-white-intense flex h-10 w-[14.5rem] items-center gap-2 rounded-full px-3 text-[#0a0a0a]">
              <button
                type="button"
                onClick={toggleMusicPlay}
                aria-label={musicPlaying ? 'Pause ambient music' : 'Play ambient music'}
                aria-pressed={musicPlaying}
                title={musicPlaying ? 'Pause Track' : 'Play Track'}
                className="flex size-7 items-center justify-center rounded-full transition-opacity hover:opacity-65"
              >
                {musicPlaying ? <DotPauseIcon size={15} /> : <DotPlayIcon size={15} />}
              </button>

              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-black/20">
                <div
                  className="h-full bg-[#0a0a0a] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <button
                type="button"
                onClick={toggleMusicMute}
                aria-label={musicMuted ? 'Unmute ambient music' : 'Mute ambient music'}
                aria-pressed={musicMuted}
                title={musicMuted ? 'Unmute Music' : 'Mute Music'}
                className="flex size-7 items-center justify-center rounded-full transition-opacity hover:opacity-65"
              >
                {musicMuted ? <DotVolumeOffIcon size={15} /> : <DotVolumeOnIcon size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setGridDensity((d) => (d === 'fine' ? 'coarse' : 'fine'))}
                aria-label="Toggle dot matrix grid density"
                title="Toggle dot matrix density"
                className="flex size-7 items-center justify-center rounded-full transition-opacity hover:opacity-65"
              >
                <DotGridToggleIcon size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Center 12-Col Split: Editorial Narrative + Hardware Selector | Spec Console */}
        <div className="relative z-10 my-8 grid grid-cols-1 items-start gap-8 lg:my-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative & Tactile Vertical Selector Switches (5 cols) */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="font-editorial text-[2.2rem] leading-[1.04] font-normal text-white sm:text-[2.75rem] lg:text-[3.05rem]">
                How I engineer fast, responsive{' '}
                <span className="italic text-white/90">web interfaces.</span>
              </h3>
              <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-neutral-400">
                Cycle through the core engineering pillars behind my NixaFin internship builds and
                open-source GitHub repositories.
              </p>
            </div>

            {/* Vertical Hardware Selector Keys */}
            <div
              role="tablist"
              aria-label="Engineering pillars"
              className="mt-8 flex flex-col gap-2.5"
            >
              {LAB_MODULES.map((mod, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={mod.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-white bg-[#f4f4f5] text-[#0a0a0a] shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                        : 'border-white/10 bg-white/[0.03] text-white/80 hover:border-white/25 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs tracking-[0.06em] ${
                          isActive ? 'text-neutral-500' : 'text-neutral-500'
                        }`}
                      >
                        {mod.index}
                      </span>
                      <span className="font-mono text-[13px] font-medium tracking-[0.05em] uppercase">
                        {mod.tab}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] tracking-[0.06em] uppercase ${
                          isActive ? 'text-neutral-600' : 'text-neutral-500'
                        }`}
                      >
                        {mod.shortStack}
                      </span>
                      <span
                        className={`size-2 rounded-full transition-colors ${
                          isActive ? 'bg-[#d71921]' : 'bg-white/20 group-hover:bg-white/40'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Architecture Console & Verified GitHub Strip (7 cols) */}
          <div className="space-y-4 lg:col-span-7">
            <div
              role="tabpanel"
              aria-label={current.title}
              className="rounded-2xl border border-white/12 bg-[#121215]/95 p-5 backdrop-blur-md sm:p-6"
            >
              {/* Console Top Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-white/12 pb-4">
                <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-400 uppercase">
                  {current.eyebrow}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-neutral-300 uppercase">
                  <span>ACTIVE</span>
                  <span className="size-1.5 rounded-full bg-[#d71921] animate-pulse-dot" />
                </span>
              </div>

              {/* Pillar Heading & Detail */}
              <div className="mt-5">
                <h4 className="font-editorial text-2xl leading-tight text-white sm:text-[1.95rem]">
                  {current.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">{current.detail}</p>
              </div>

              {/* Interactive 3-Node Architecture Flow */}
              <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-black/45 p-3 sm:grid-cols-3">
                {current.pipeline.map((node, nodeIdx) => (
                  <div
                    key={node.step}
                    className="relative flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 sm:flex-col sm:items-start sm:gap-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-neutral-500">{node.step}</span>
                      <span className="font-mono text-[11px] font-medium tracking-[0.05em] text-white uppercase">
                        {node.node}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`size-1.5 rounded-full ${
                          nodeIdx === current.pipeline.length - 1 ? 'bg-[#d71921]' : 'bg-white/35'
                        }`}
                      />
                      <span className="font-sans text-[11px] text-neutral-400">{node.note}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3-Column Spec Telemetry Cells */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-black/50 px-3.5 py-3"
                  >
                    <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                      {m.label}
                    </p>
                    <p className="mt-1.5 font-mono text-[13px] font-medium tracking-[0.04em] text-white uppercase">
                      {m.value}
                    </p>
                  </div>
                ))}

                <div className="col-span-2 rounded-xl border border-white/10 bg-black/50 px-3.5 py-3 sm:col-span-1">
                  <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                    STAGE
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 font-ndot text-sm tracking-wider text-white">
                    <span>
                      {current.index} / 0{LAB_MODULES.length}
                    </span>
                    <span className="size-1.5 rounded-full bg-[#d71921]" aria-hidden="true" />
                  </p>
                </div>
              </div>

              {/* Related Repositories & Build Verification Footer */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-white/12 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                    REPOS:
                  </span>
                  {current.repos.map((repo) => (
                    <a
                      key={repo.slug}
                      href={`${PROFILE.githubUrl}/${repo.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-white/90 transition-colors hover:border-white/30 hover:bg-white/15"
                    >
                      <span>{repo.label}</span>
                      <DotExternalIcon size={11} />
                    </a>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-emerald-400 uppercase">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>BUILD: PASSING</span>
                </span>
              </div>
            </div>

            {/* Verified GitHub Profile Identity Strip */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-black/55 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  className="size-11 rounded-xl object-cover object-top ring-1 ring-white/20"
                />
                <div>
                  <p className="font-editorial text-xl leading-none text-white">{PROFILE.name}</p>
                  <p className="mt-1.5 font-mono text-[11px] tracking-[0.05em] text-neutral-400 uppercase">
                    @{PROFILE.githubHandle} · 15 PUBLIC REPOS · NIXAFIN INTERN
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#f4f4f5] px-4 font-mono text-[11px] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase transition-opacity hover:opacity-85"
              >
                <span>GITHUB PROFILE</span>
                <DotChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Hardware Telemetry Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.08em] text-white/50 uppercase">
          <span>AUDIO: {musicPlaying ? (musicMuted ? 'MUTED' : 'SYNTH ACTIVE') : 'READY'}</span>
          <span>MATRIX: {gridDensity.toUpperCase()} · STACK: MERN · TAILWIND · FRAMER</span>
        </div>
      </div>
    </section>
  )
}
