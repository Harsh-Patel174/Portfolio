import { useEffect, useRef, useState } from 'react'

interface NothingScrollbarProps {
  hidden?: boolean
}

export function NothingScrollbar({ hidden = false }: NothingScrollbarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [scrollState, setScrollState] = useState({
    progress: 0,
    thumbRatio: 0.35,
  })
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const progress = Math.max(0, Math.min(1, scrollTop / maxScroll))
      const rawRatio = window.innerHeight / Math.max(window.innerHeight, doc.scrollHeight)
      const thumbRatio = Math.max(0.16, Math.min(0.55, rawRatio))

      setScrollState({ progress, thumbRatio })
    }

    const onScrollOrResize = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  const scrubToClientY = (clientY: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' })
  }

  useEffect(() => {
    if (!dragging) return

    const onPointerMove = (e: PointerEvent) => {
      scrubToClientY(e.clientY)
    }
    const onPointerUp = () => {
      setDragging(false)
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [dragging])

  const pct = Math.round(scrollState.progress * 100)
  const pctLabel = String(pct).padStart(2, '0')
  const thumbHeightPct = scrollState.thumbRatio * 100
  const thumbTopPct = scrollState.progress * (100 - thumbHeightPct)

  return (
    <aside
      aria-label="Page scroll indicator"
      className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-200 lg:flex print:hidden ${
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        role="scrollbar"
        aria-controls="root"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        tabIndex={0}
        data-card="true"
        onPointerDown={(e) => {
          e.preventDefault()
          setDragging(true)
          scrubToClientY(e.clientY)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            window.scrollBy({ top: 180, behavior: 'smooth' })
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            window.scrollBy({ top: -180, behavior: 'smooth' })
          }
        }}
        className={`flex w-[34px] select-none flex-col items-center gap-3 rounded-full border bg-[#161618]/85 px-2 py-3.5 backdrop-blur-md transition-colors focus:outline-none focus-visible:outline-1 focus-visible:outline-white/60 ${
          dragging ? 'border-white/30' : 'border-white/15 hover:border-white/25'
        }`}
      >
        {/* Top Nothing Red Status Dot */}
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[#d71921]"
        />

        {/* Vertical Dashed Track + Proportional White / Nothing Red Capsule Thumb */}
        <div
          ref={trackRef}
          className="relative flex h-[168px] w-[10px] justify-center"
        >
          {/* Dashed gauge rail */}
          <div
            aria-hidden="true"
            className="h-full w-[2px]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(255,255,255,0.28) 0 4px, transparent 4px 8px)',
            }}
          />

          {/* Sliding solid pill thumb */}
          <div
            aria-hidden="true"
            style={{
              height: `${thumbHeightPct.toFixed(2)}%`,
              top: `${thumbTopPct.toFixed(2)}%`,
            }}
            className={`absolute left-1/2 w-[3.5px] -translate-x-1/2 rounded-full transition-colors ${
              dragging ? 'bg-[#d71921]' : 'bg-white/90'
            }`}
          />
        </div>

        {/* Bottom 2-digit Scroll Percentage Readout */}
        <span
          className={`font-mono text-[10px] leading-none tracking-wider transition-colors ${
            dragging ? 'text-white/90' : 'text-white/55'
          }`}
        >
          {pctLabel}
        </span>
      </div>
    </aside>
  )
}
