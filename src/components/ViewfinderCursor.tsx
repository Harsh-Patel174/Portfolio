import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, select, [role="button"], [data-card="true"], label, input[type="checkbox"]'

const TEXT_INPUT_SELECTOR = 'input:not([type="checkbox"]), textarea'

type CursorMode = 'default' | 'hover' | 'text'

function isPointerOverText(x: number, y: number, targetEl: Element | null): boolean {
  if (!targetEl) return false
  if (targetEl.closest(TEXT_INPUT_SELECTOR)) return true
  if (targetEl.closest('[aria-hidden="true"], svg, img')) return false

  // Verify pointer actually sits near rendered characters (not trailing empty box space)
  type CaretDoc = Document & {
    caretPositionFromPoint?: (px: number, py: number) => { offsetNode: Node; offset: number } | null
  }
  const doc = document as CaretDoc

  let node: Node | null = null
  let offset = 0

  if (typeof document.caretRangeFromPoint === 'function') {
    const range = document.caretRangeFromPoint(x, y)
    if (range) {
      node = range.startContainer
      offset = range.startOffset
    }
  } else if (typeof doc.caretPositionFromPoint === 'function') {
    const pos = doc.caretPositionFromPoint(x, y)
    if (pos) {
      node = pos.offsetNode
      offset = pos.offset
    }
  }

  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  const text = node.textContent ?? ''
  if (!text.trim()) return false

  const start = Math.max(0, offset - 1)
  const end = Math.min(text.length, offset + 1)
  if (start === end) return false

  const charRange = document.createRange()
  charRange.setStart(node, start)
  charRange.setEnd(node, end)
  const rect = charRange.getBoundingClientRect()

  return (
    x >= rect.left - 8 &&
    x <= rect.right + 8 &&
    y >= rect.top - 4 &&
    y <= rect.bottom + 4
  )
}

export function ViewfinderCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [pressed, setPressed] = useState(false)

  const dotRef = useRef<HTMLDivElement | null>(null)
  const bracketsRef = useRef<HTMLDivElement | null>(null)

  const targetRef = useRef({ x: -100, y: -100 })
  const bracketPosRef = useRef({ x: -100, y: -100 })
  const visibleRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => {
      const fine = mq.matches
      setEnabled(fine)
      document.documentElement.classList.toggle('has-custom-cursor', fine)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let rafId = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      targetRef.current.x = e.clientX
      targetRef.current.y = e.clientY

      if (!visibleRef.current) {
        visibleRef.current = true
        bracketPosRef.current.x = e.clientX
        bracketPosRef.current.y = e.clientY
        setVisible(true)
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }

      const targetEl = e.target instanceof Element ? e.target : null
      if (targetEl?.closest(INTERACTIVE_SELECTOR)) {
        setMode('hover')
      } else if (isPointerOverText(e.clientX, e.clientY, targetEl)) {
        setMode('text')
      } else {
        setMode('default')
      }
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => {
      visibleRef.current = false
      setVisible(false)
      setPressed(false)
      setMode('default')
    }

    const loop = () => {
      const bx = bracketPosRef.current.x
      const by = bracketPosRef.current.y
      const tx = targetRef.current.x
      const ty = targetRef.current.y

      // Smooth subtle lag on outer corner brackets for tactile camera-reticle feel
      bracketPosRef.current.x = bx + (tx - bx) * 0.28
      bracketPosRef.current.y = by + (ty - by) * 0.28

      if (bracketsRef.current) {
        bracketsRef.current.style.transform = `translate3d(${bracketPosRef.current.x}px, ${bracketPosRef.current.y}px, 0)`
      }

      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  const isHover = mode === 'hover'
  const isText = mode === 'text'

  const bracketClasses = isText
    ? 'scale-50 opacity-0'
    : pressed
      ? 'scale-75 opacity-100'
      : isHover
        ? 'scale-125 opacity-100'
        : 'scale-100 opacity-100'

  const coreClasses = isText
    ? 'h-[22px] w-[2.5px] bg-white'
    : isHover
      ? `${pressed ? 'scale-125' : 'scale-75'} size-[6px] bg-[#d71921]`
      : `${pressed ? 'scale-125' : 'scale-100'} size-[6px] bg-white`

  return (
    <div
      aria-hidden="true"
      data-cursor-mode={mode}
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 print:hidden ${
        isHover ? 'mix-blend-normal' : 'mix-blend-difference'
      } ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Exact-tracking center dot / vertical text caret bar */}
      <div ref={dotRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,transform,background-color] duration-150 ease-out ${coreClasses}`}
        />
      </div>

      {/* Smoothly lagging 4-corner viewfinder reticle */}
      <div
        ref={bracketsRef}
        className="fixed left-0 top-0 -ml-[14px] -mt-[14px] will-change-transform"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className={`transition-[transform,opacity,color] duration-200 ease-out ${
            isHover ? 'text-[#d71921]' : 'text-white'
          } ${bracketClasses}`}
        >
          {/* Top-left bracket */}
          <path d="M2 8V2H8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          {/* Top-right bracket */}
          <path d="M20 2H26V8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          {/* Bottom-left bracket */}
          <path d="M2 20V26H8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          {/* Bottom-right bracket */}
          <path d="M20 26H26V20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      </div>
    </div>
  )
}
