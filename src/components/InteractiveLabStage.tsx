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

const LAB_MODULES = [
  {
    index: '01',
    tab: 'ARCHITECTURE',
    eyebrow: 'MODULE 01 // COMPONENT SYSTEMS',
    title: 'Modular React & strict TypeScript.',
    detail:
      'Composable UI primitives, predictable state management, and reusable design tokens built for scale across fintech dashboards and team workspaces.',
    metrics: [
      { label: 'RUNTIME', value: 'REACT 19' },
      { label: 'TYPING', value: 'STRICT TS' },
    ],
    repos: ['Aquapay', 'Collab', 'EMS-Employee-Management-System-'],
  },
  {
    index: '02',
    tab: 'MOTION & UI',
    eyebrow: 'MODULE 02 // KINETIC INTERACTION',
    title: 'Tailwind CSS, Framer Motion & GSAP.',
    detail:
      'Architectural 12-column Tailwind CSS layouts paired with Framer Motion micro-interactions, GSAP ScrollTrigger timelines, and responsive surfaces.',
    metrics: [
      { label: 'STYLING', value: 'TAILWIND CSS' },
      { label: 'MOTION', value: 'FRAMER + GSAP' },
    ],
    repos: ['GTAVI-landing-page', 'Harsh-Patel174'],
  },
  {
    index: '03',
    tab: 'MERN & APIS',
    eyebrow: 'MODULE 03 // FULL-STACK ARCHITECTURE',
    title: 'MERN stack & clean REST contracts.',
    detail:
      'End-to-end MongoDB, Express.js, React, and Node.js applications with structured request/response lifecycles and resilient fallback states.',
    metrics: [
      { label: 'STACK', value: 'MERN' },
      { label: 'DATABASE', value: 'MONGODB' },
    ],
    repos: ['GitCrawler', 'Ping'],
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
        className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-lg bg-[#0d0d0d] p-5 text-white md:aspect-video lg:p-10"
      >
        {/* Background interactive dot matrix */}
        <div
          data-gsap="parallax-dots"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: musicPlaying ? 0.36 : 0.2,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)',
            backgroundSize: gridDensity === 'fine' ? '22px 22px' : '44px 44px',
          }}
        />

        {/* Top Bar: Frosted Ambient Music Player Pill + Track Label */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="frost-white-intense flex h-12 w-full max-w-[18.5rem] items-center gap-2.5 rounded-lg px-3.5 text-[#0a0a0a]">
              <button
                type="button"
                onClick={toggleMusicPlay}
                aria-label={musicPlaying ? 'Pause ambient music' : 'Play ambient music'}
                aria-pressed={musicPlaying}
                title={musicPlaying ? 'Pause Track' : 'Play Track'}
                className="flex size-7 items-center justify-center rounded transition-opacity hover:opacity-65"
              >
                {musicPlaying ? <DotPauseIcon size={16} /> : <DotPlayIcon size={16} />}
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
                className="flex size-7 items-center justify-center rounded transition-opacity hover:opacity-65"
              >
                {musicMuted ? <DotVolumeOffIcon size={16} /> : <DotVolumeOnIcon size={16} />}
              </button>

              <button
                type="button"
                onClick={() => setGridDensity((d) => (d === 'fine' ? 'coarse' : 'fine'))}
                aria-label="Toggle dot matrix grid density"
                title="Toggle dot matrix density"
                className="flex size-7 items-center justify-center rounded transition-opacity hover:opacity-65"
              >
                <DotGridToggleIcon size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 rounded border border-white/15 bg-white/[0.04] px-3 py-1.5 font-tech text-[10px] text-white/85">
              <span
                className={`size-1.5 rounded-full ${
                  musicPlaying && !musicMuted
                    ? 'bg-[#d71921] animate-pulse-dot'
                    : 'bg-white/40'
                }`}
              />
              <span>
                {musicPlaying
                  ? musicMuted
                    ? 'GLYPH 01 // MUTED'
                    : 'PLAYING // GLYPH 01 (AMBIENT)'
                  : 'SOUNDTRACK // PLAY GLYPH 01'}
              </span>
            </div>
          </div>

          <span className="font-ndot text-xs tracking-wider text-white/80">
            ENGINEERING LAB // {PROFILE.githubHandle.toUpperCase()}
          </span>
        </div>

        {/* Center 12-Col Editorial + Architecture Showcase */}
        <div className="relative z-10 my-8 grid grid-cols-1 items-center gap-8 md:my-auto md:grid-cols-12">
          {/* Left Narrative & Module Selector */}
          <div className="md:col-span-5">
            <p className="font-tech text-[11px] text-[#ffeb00]">SYSTEMS &amp; CRAFT</p>
            <h3 className="mt-2 font-editorial text-3xl leading-[1.08] font-normal text-white md:text-4xl lg:text-[2.75rem]">
              How I engineer fast, responsive web interfaces.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Cycle through the core engineering pillars behind my NixaFin internship builds and open-source GitHub repositories.
            </p>

            {/* Module Switcher Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LAB_MODULES.map((mod, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={mod.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-1.5 rounded px-3 py-2 font-tech text-[10px] transition-colors ${
                      isActive
                        ? 'bg-white text-[#0a0a0a]'
                        : 'border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <span>{mod.index}</span>
                    <span>{mod.tab}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Live Module Specification & Verified GitHub Card */}
          <div className="space-y-3 md:col-span-7">
            {/* Active Pillar Detail Card */}
            <div className="rounded-lg border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-ndot text-xs tracking-wider text-white/75">
                  {current.eyebrow}
                </span>
                <span className="size-2 rounded-sm bg-[#d71921]" aria-hidden="true" />
              </div>

              <h4 className="mt-2 font-editorial text-2xl text-white md:text-[1.85rem]">
                {current.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{current.detail}</p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {current.metrics.map((m) => (
                  <div key={m.label} className="rounded bg-black/50 px-3 py-2.5">
                    <p className="font-tech text-[9px] text-neutral-400">{m.label}</p>
                    <p className="mt-1 font-tech text-xs text-white">{m.value}</p>
                  </div>
                ))}
                <div className="col-span-2 rounded bg-black/50 px-3 py-2.5 sm:col-span-1">
                  <p className="font-tech text-[9px] text-neutral-400">STAGE</p>
                  <p className="mt-1 font-ndot text-xs text-[#ffeb00]">
                    {current.index} / 0{LAB_MODULES.length}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                <span className="font-tech text-[9px] text-neutral-400">RELATED REPOS:</span>
                {current.repos.map((repo) => (
                  <a
                    key={repo}
                    href={`${PROFILE.githubUrl}/${repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 font-tech text-[10px] text-white transition-colors hover:bg-white/20"
                  >
                    <span>{repo}</span>
                    <DotExternalIcon size={11} />
                  </a>
                ))}
              </div>
            </div>

            {/* Verified GitHub Profile Strip */}
            <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-black/60 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  className="size-11 rounded-lg object-cover object-top ring-1 ring-white/20"
                />
                <div>
                  <p className="font-editorial text-lg text-white">{PROFILE.name}</p>
                  <p className="font-tech text-[10px] text-neutral-400">
                    @{PROFILE.githubHandle} · 15 PUBLIC REPOS · NIXAFIN INTERN
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded bg-white px-4 font-tech text-[11px] text-[#0a0a0a] transition-opacity hover:opacity-85"
              >
                <span>GITHUB PROFILE</span>
                <DotChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div className="relative z-10 flex items-center justify-between font-tech text-[10px] text-white/50">
          <span>AUDIO: {musicPlaying ? (musicMuted ? 'MUTED' : 'SYNTH ACTIVE') : 'READY'}</span>
          <span>MATRIX: {gridDensity.toUpperCase()}</span>
        </div>
      </div>
    </section>
  )
}
