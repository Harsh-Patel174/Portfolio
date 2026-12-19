import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolioData'

interface LoadingScreenProps {
  onComplete: () => void
}

const TOTAL_SEGMENTS = 20

const STATUS_STEPS = [
  { threshold: 0, text: 'BOOTING PORTFOLIO OS' },
  { threshold: 35, text: 'HYDRATING FULL-STACK SYSTEMS' },
  { threshold: 72, text: 'CALIBRATING MOTION & TELEMETRY' },
  { threshold: 96, text: 'SYSTEM READY' },
]

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 100
      : 0,
  )
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      const quickExit = window.setTimeout(() => setExiting(true), 120)
      const quickDone = window.setTimeout(onComplete, 300)
      return () => {
        window.clearTimeout(quickExit)
        window.clearTimeout(quickDone)
      }
    }

    const durationMs = 1050
    let start: number | null = null
    let rafId = 0
    let exitTimer = 0
    let doneTimer = 0

    const tick = (now: number) => {
      if (start === null) start = now
      const elapsed = Math.max(0, now - start)
      const t = Math.min(1, Math.max(0, elapsed / durationMs))
      // Smooth ease-out curve clamped strictly to 0..100
      const eased = 1 - Math.pow(1 - t, 3)
      const next = Math.min(100, Math.max(0, Math.round(eased * 100)))
      setProgress(next)

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true)
          doneTimer = window.setTimeout(onComplete, 420)
        }, 160)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  const activeSegments = Math.max(1, Math.round((progress / 100) * TOTAL_SEGMENTS))
  const statusLabel =
    [...STATUS_STEPS].reverse().find((step) => progress >= step.threshold)?.text ??
    STATUS_STEPS[0].text

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#0a0a0a] px-6 py-7 text-white transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 sm:py-9 print:hidden ${
        exiting ? '-translate-y-6 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    >
      {/* Top Hardware Telemetry Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span
            className={`size-2 rounded-full ${
              progress >= 100 ? 'bg-[#d71921]' : 'bg-[#d71921] animate-pulse-dot'
            }`}
            aria-hidden="true"
          />
          <span className="font-ndot text-xs tracking-wider text-white sm:text-sm">
            {PROFILE.brandMark}
          </span>
        </div>

        <span className="font-mono text-[10px] tracking-[0.1em] text-neutral-400 uppercase sm:text-[11px]">
          VADODARA, IN // 2026
        </span>
      </div>

      {/* Center Hardware Loader Card */}
      <div className="mx-auto w-full max-w-[440px]">
        <div className="relative rounded-2xl border border-white/12 bg-[#111113]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)] sm:p-7">
          {/* Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-[#d71921]/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-white/25"
          />

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-400 uppercase">
                PORTFOLIO // 01
              </p>
              <h1 className="mt-1.5 font-editorial text-3xl leading-none font-normal text-white">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 font-sans text-xs text-neutral-400">
                Full-Stack MERN Developer
              </p>
            </div>

            <div className="text-right">
              <span className="font-ndot text-3xl leading-none tracking-wider text-white sm:text-4xl">
                {String(progress).padStart(2, '0')}
                <span className="text-lg text-[#d71921]">%</span>
              </span>
            </div>
          </div>

          {/* 20-Segment Hardware Matrix Bar */}
          <div className="mt-6 flex gap-1" aria-hidden="true">
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
              const lit = idx < activeSegments
              const isHead = idx === activeSegments - 1 && progress < 100
              return (
                <span
                  key={idx}
                  className={`h-3.5 flex-1 rounded-[2px] transition-colors duration-75 ${
                    isHead
                      ? 'bg-[#d71921]'
                      : lit
                        ? 'bg-[#f4f4f5]'
                        : 'bg-white/[0.08]'
                  }`}
                />
              )
            })}
          </div>

          {/* Live Status Readout */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-white/10 pt-3">
            <span className="font-mono text-[10px] tracking-[0.06em] text-neutral-300 uppercase">
              {statusLabel}
            </span>
            <span className="font-mono text-[10px] tracking-[0.06em] text-neutral-500 uppercase">
              MERN · TS · MOTION
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
        <span>GITHUB // {PROFILE.githubHandle.toUpperCase()}</span>
        <span>{progress >= 100 ? 'LAUNCHING INTERFACE' : 'LOADING ASSETS'}</span>
      </div>
    </div>
  )
}
