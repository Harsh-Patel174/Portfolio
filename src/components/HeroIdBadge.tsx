import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PROFILE } from '../data/portfolioData'
import { DotClose } from './DotIcons'

interface PopupCoords {
  left: number
  top: number
}

export function HeroIdBadge() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const assemblyRef = useRef<HTMLDivElement | null>(null)
  const sheenRef = useRef<HTMLDivElement | null>(null)
  const qrBtnRef = useRef<HTMLButtonElement | null>(null)

  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [coords, setCoords] = useState<PopupCoords>({ left: 16, top: 80 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const stage = stageRef.current
    const assembly = assemblyRef.current
    if (!stage || !assembly) return

    const trackRoot = stage.closest('#hero') ?? stage

    const pointerTarget = { rx: 0, ry: 0, rz: 0, px: 56, py: 24 }
    const current = { rx: 0, ry: 0, rz: 0, px: 56, py: 24, pointerMix: 0 }
    let pointerActiveUntil = 0
    let rafId = 0
    let startTs: number | null = null

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent
      if (pe.pointerType && pe.pointerType !== 'mouse' && pe.pointerType !== 'pen') return

      const rect = stage.getBoundingClientRect()
      const cx = rect.left + rect.width * 0.5
      const cy = rect.top + rect.height * 0.42

      const nx = Math.max(-1, Math.min(1, (pe.clientX - cx) / 340))
      const ny = Math.max(-1, Math.min(1, (pe.clientY - cy) / 300))

      pointerTarget.ry = nx * 9
      pointerTarget.rx = -ny * 7
      pointerTarget.rz = nx * 2.2
      pointerTarget.px = 50 + nx * 32
      pointerTarget.py = 30 + ny * 26
      pointerActiveUntil = performance.now() + 1800
    }

    const onPointerLeave = () => {
      pointerActiveUntil = 0
    }

    const tick = (now: number) => {
      if (startTs === null) startTs = now
      const t = (now - startTs) / 1000

      // Gentle multi-sine air drift so the hanging lanyard card moves organically on its own
      const breezeRy = Math.sin(t * 0.85) * 4.4 + Math.sin(t * 0.37 + 1.1) * 2.2
      const breezeRx = Math.cos(t * 0.62 + 0.4) * 2.6 + Math.sin(t * 1.15) * 0.9
      const breezeRz = Math.sin(t * 0.55 + 2.0) * 1.7 + Math.cos(t * 0.28) * 0.75
      const breezePx = 56 + Math.sin(t * 0.85) * 16
      const breezePy = 24 + Math.cos(t * 0.62) * 12

      const hasRecentPointer = finePointer && performance.now() < pointerActiveUntil
      const mixTarget = hasRecentPointer ? 1 : 0
      current.pointerMix += (mixTarget - current.pointerMix) * 0.045

      const targetRy = breezeRy * (1 - current.pointerMix * 0.65) + pointerTarget.ry * current.pointerMix
      const targetRx = breezeRx * (1 - current.pointerMix * 0.65) + pointerTarget.rx * current.pointerMix
      const targetRz = breezeRz * (1 - current.pointerMix * 0.65) + pointerTarget.rz * current.pointerMix
      const targetPx = breezePx * (1 - current.pointerMix) + pointerTarget.px * current.pointerMix
      const targetPy = breezePy * (1 - current.pointerMix) + pointerTarget.py * current.pointerMix

      const ease = 0.08
      current.rx += (targetRx - current.rx) * ease
      current.ry += (targetRy - current.ry) * ease
      current.rz += (targetRz - current.rz) * ease
      current.px += (targetPx - current.px) * ease
      current.py += (targetPy - current.py) * ease

      assembly.style.transform = `rotateY(${current.ry.toFixed(3)}deg) rotateX(${current.rx.toFixed(3)}deg) rotateZ(${current.rz.toFixed(3)}deg)`

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle at ${current.px.toFixed(1)}% ${current.py.toFixed(1)}%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 58%)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    if (finePointer) {
      trackRoot.addEventListener('pointermove', onPointerMove, { passive: true })
      trackRoot.addEventListener('pointerleave', onPointerLeave)
    }
    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (finePointer) {
        trackRoot.removeEventListener('pointermove', onPointerMove)
        trackRoot.removeEventListener('pointerleave', onPointerLeave)
      }
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!pinned) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinned(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pinned])

  const updatePopupCoords = () => {
    const btn = qrBtnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const popupWidth = 320
    const popupHeight = 410
    const left = Math.max(16, rect.left - popupWidth - 26)
    const top = Math.max(72, Math.min(window.innerHeight - popupHeight - 16, rect.bottom - popupHeight + 24))
    setCoords({ left, top })
  }

  const handleQrEnter = () => {
    updatePopupCoords()
    setHovered(true)
  }

  const handleQrLeave = () => {
    setHovered(false)
  }

  const handleQrClick = () => {
    updatePopupCoords()
    setPinned((prev) => !prev)
  }

  const showHoverPopup = hovered && !pinned

  const qrCardMarkup = (showClose: boolean) => (
    <div
      className="relative w-[348px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#111113] p-4 text-white shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      {/* Top Row */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
          <span className="size-2 shrink-0 rounded-full bg-[#d71921]" aria-hidden="true" />
          <span className="font-tech text-[10px] tracking-wider text-white">
            QUICK CONNECT // 01
          </span>
        </span>

        <div className="flex shrink-0 items-center gap-2">
          <span className="whitespace-nowrap font-ndot text-xs tracking-wider text-white/75">
            HARSH ( P )
          </span>
          {showClose && (
            <button
              type="button"
              onClick={() => setPinned(false)}
              aria-label="Close QR popup"
              className="flex size-6 items-center justify-center rounded bg-white/10 text-white hover:bg-white/20"
            >
              <DotClose size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Middle QR Frame with 4 Corner Brackets (Top-Right Red) */}
      <div className="relative mt-3.5 rounded-xl border border-white/10 bg-[#151517] p-3">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1.5 size-3 rounded-tl border-l border-t border-white/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 size-3 rounded-tr border-r border-t border-[#d71921]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 size-3 rounded-bl border-b border-l border-white/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 size-3 rounded-br border-b border-r border-white/35"
        />

        <div className="overflow-hidden rounded-xl bg-[#f4f4f5] p-3">
          <img
            src="/images/id-qrcode.png"
            alt="Harsh N Patel Quick Connect QR Code"
            className="block aspect-square w-full object-contain"
          />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="whitespace-nowrap font-editorial text-[26px] leading-none font-normal text-white">
            Scan to <span className="italic">connect.</span>
          </p>
          <p className="mt-1.5 whitespace-nowrap font-tech text-[10px] tracking-wider text-neutral-400">
            HARSH N PATEL
          </p>
        </div>

        <span className="shrink-0 whitespace-nowrap rounded border border-white/15 bg-white/[0.04] px-2.5 py-1.5 font-tech text-[10px] text-neutral-300">
          22.31° N, 73.18° E
        </span>
      </div>
    </div>
  )

  return (
    <>
      <div
        ref={stageRef}
        className="relative flex h-[430px] w-full select-none items-center justify-center overflow-visible sm:h-[520px]"
        style={{ perspective: '1100px' }}
      >
        {/* Responsive scale wrapper keeps 440x520 assembly crisp without mobile overflow */}
        <div className="origin-center scale-[0.78] sm:scale-95 lg:scale-100">
          <div
            ref={assemblyRef}
            className="relative h-[520px] w-[440px] will-change-transform"
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: '50% 12%',
            }}
          >
            {/* Hanging Lanyard Straps Coming From Above */}
            <svg
              className="pointer-events-none absolute -top-[240px] left-0 z-[2] h-[760px] w-[440px] drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)]"
              viewBox="0 -240 440 760"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{ transform: 'translateZ(4px)' }}
            >
              <defs>
                <linearGradient
                  id="id-strap-left-grad"
                  x1="108"
                  y1="-240"
                  x2="211"
                  y2="72"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#27272a" />
                  <stop offset="50%" stopColor="#323238" />
                  <stop offset="100%" stopColor="#1e1e22" />
                </linearGradient>
                <linearGradient
                  id="id-strap-right-grad"
                  x1="316"
                  y1="-240"
                  x2="217"
                  y2="72"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3f3f46" />
                  <stop offset="50%" stopColor="#2c2c32" />
                  <stop offset="100%" stopColor="#1b1b1f" />
                </linearGradient>
                <path id="id-strand-left" d="M 108 -240 C 134 -120, 168 6, 211 72" />
                <path id="id-strand-right" d="M 316 -240 C 290 -120, 256 6, 217 72" />
                <path id="id-tp-left" d="M 148 -46 C 164 -2, 184 32, 204 64" />
                <path id="id-tp-right" d="M 222 64 C 242 32, 262 -2, 278 -46" />
              </defs>

              {/* Left hanging strand */}
              <use
                href="#id-strand-left"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <use
                href="#id-strand-left"
                stroke="url(#id-strap-left-grad)"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <use
                href="#id-strand-left"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="22"
                strokeDasharray="1 2"
                strokeLinecap="round"
              />
              <text
                fill="rgba(255,255,255,0.86)"
                fontFamily="var(--font-ndot)"
                fontSize="8.5"
                letterSpacing="1.8"
              >
                <textPath href="#id-tp-left" startOffset="6%">
                  PORTFOLIO •
                </textPath>
              </text>

              {/* Right hanging strand */}
              <use
                href="#id-strand-right"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <use
                href="#id-strand-right"
                stroke="url(#id-strap-right-grad)"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <use
                href="#id-strand-right"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="22"
                strokeDasharray="1 2"
                strokeLinecap="round"
              />
              <text
                fill="rgba(255,255,255,0.88)"
                fontFamily="var(--font-ndot)"
                fontSize="8.5"
                letterSpacing="1.8"
              >
                <textPath href="#id-tp-right" startOffset="12%">
                  • PORTFOLIO
                </textPath>
              </text>
            </svg>

            {/* Front Lanyard Strap + Bartack Stitch + Brushed Metal Clamp */}
            <div className="id-strap-front">
              <span className="id-strap-text">ID</span>
              <span className="mt-1 size-1 rounded-full bg-[#d71921] shadow-[0_0_6px_rgba(215,25,33,0.65)]" />
              <span className="id-strap-stitch" />
              <div className="id-metal-clip" />
            </div>

            {/* Main Alabaster Hardware ID Card */}
            <div className="id-hardware-card">
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    'radial-gradient(circle at 75% 22%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 58%)',
                }}
              />

              <div className="id-card-slot" />

              <div className="relative z-[2] my-[6px] flex flex-1 items-center justify-center">
                <div className="id-portrait-mask">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Harsh N Patel ID Badge Portrait"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.16] brightness-[0.98]"
                  />
                </div>
              </div>

              <div className="relative z-[2] flex items-end justify-between gap-2.5 pt-1.5">
                <div className="flex flex-col gap-0.5">
                  <p className="font-editorial text-[26px] leading-none font-normal tracking-[-0.01em] text-[#0a0a0a]">
                    Harsh N Patel
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-[1.3] font-medium text-zinc-800">
                    Full-Stack Developer
                  </p>
                  <p className="mt-0.5 font-ndot text-[9.5px] tracking-[0.08em] text-zinc-600 uppercase">
                    17-April - 2005
                  </p>
                </div>

                {/* Interactive QR Trigger + Scan Label */}
                <div className="flex shrink-0 flex-col items-center gap-1">
                  <button
                    ref={qrBtnRef}
                    type="button"
                    onMouseEnter={handleQrEnter}
                    onMouseLeave={handleQrLeave}
                    onFocus={handleQrEnter}
                    onBlur={handleQrLeave}
                    onClick={handleQrClick}
                    aria-label="Scan QR code to connect"
                    title="Hover or click to enlarge QR code"
                    className="flex size-12 shrink-0 items-center justify-center rounded-[5px] border border-black/15 bg-white p-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform duration-150 hover:scale-105 hover:border-[#0a0a0a]"
                  >
                    <img
                      src="/images/id-qrcode.png"
                      alt="Scan QR code"
                      className="h-full w-full object-contain"
                    />
                  </button>
                  <span className="font-ndot text-[8.5px] leading-none tracking-[0.14em] text-zinc-600 uppercase">
                    SCAN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Hover QR Popup (Rendered via Portal to avoid 3D tilt/clipping) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            role="tooltip"
            aria-hidden={!showHoverPopup}
            style={{ left: `${coords.left}px`, top: `${coords.top}px` }}
            className={`pointer-events-none fixed z-[70] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showHoverPopup
                ? 'translate-y-0 scale-100 opacity-100'
                : 'translate-y-2 scale-95 opacity-0'
            }`}
          >
            {qrCardMarkup(false)}
          </div>,
          document.body,
        )}

      {/* Click / Tap Pinned QR Modal (great for mobile or steady scanning) */}
      {pinned &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Connect QR Code"
            onClick={() => setPinned(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <div onClick={(e) => e.stopPropagation()}>{qrCardMarkup(true)}</div>
          </div>,
          document.body,
        )}
    </>
  )
}
