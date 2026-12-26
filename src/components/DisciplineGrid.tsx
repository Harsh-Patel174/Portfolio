import { useCallback, useState } from 'react'
import { scrollSound } from '../utils/scrollSound'
import { SKILL_KEYS, type SkillKeySpec } from './SkillKeycaps'
import { ThreeKeyboardCanvas } from './ThreeKeyboardCanvas'

export function DisciplineGrid() {
  const [selectedId, setSelectedId] = useState<string>('react')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [webglAvailable, setWebglAvailable] = useState(true)

  const activeId = hoveredId ?? selectedId
  const activeSkill: SkillKeySpec =
    SKILL_KEYS.find((k) => k.id === activeId) ?? SKILL_KEYS[4] ?? SKILL_KEYS[0]
  const activeIndex = Math.max(
    1,
    SKILL_KEYS.findIndex((k) => k.id === activeSkill.id) + 1,
  )

  const handleHoverChange = useCallback((id: string | null) => {
    setHoveredId((prev) => {
      if (id && id !== prev && scrollSound.tryUnlock()) {
        scrollSound.playClick('default')
      }
      return id
    })
  }, [])

  const handlePress = useCallback((id: string) => {
    setSelectedId(id)
    setHoveredId(id)
    if (scrollSound.tryUnlock()) {
      scrollSound.playClick('default')
    }
  }, [])

  const handleContextUnavailable = useCallback(() => {
    setWebglAvailable(false)
  }, [])

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden border-t border-black/[0.06] bg-[#efefef] py-16 text-[#0a0a0a] md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        {/* Top Metadata Strip */}
        <div
          data-gsap="reveal"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#0a0a0a] uppercase">
              TECHNICAL STACK
            </span>
          </span>

          <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-500 uppercase">
            20 KEYCAPS // INTERACTIVE DISCIPLINE MATRIX
          </span>
        </div>

        {/* Split Editorial Heading */}
        <div
          data-gsap="reveal"
          className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <h2 className="font-editorial text-4xl leading-[1.06] font-normal text-[#0a0a0a] sm:text-[2.75rem] lg:text-[3.2rem]">
            Crafted by <span className="italic">discipline.</span>
          </h2>

          <p className="max-w-[440px] font-sans text-sm leading-relaxed text-neutral-600 md:text-[15px]">
            Hover or tap any mechanical keycap to inspect the languages, frameworks, and tools behind
            my full-stack MERN builds.
          </p>
        </div>

        {/* Interactive 3D Isometric Mechanical Keyboard Stage */}
        <div
          data-gsap="stage"
          className="relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c] p-6 text-white shadow-[0_24px_64px_rgba(0,0,0,0.22)] sm:p-8 lg:p-11"
        >
          {/* Subtle Starfield / Dot-Matrix Backdrop */}
          <div
            data-gsap="parallax-dots"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.45) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 size-[420px] -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Floating Keycap Specification Readout */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
                  <span className="size-1.5 rounded-full bg-[#d71921]" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.08em] text-white uppercase">
                    {activeSkill.category}
                  </span>
                </span>
                <span className="font-mono text-[10.5px] tracking-[0.08em] text-neutral-400 uppercase">
                  KEY {String(activeIndex).padStart(2, '0')} / {SKILL_KEYS.length}
                </span>
              </div>

              <div className="mt-6 min-h-[168px]">
                <h3 className="font-editorial text-4xl leading-[1.02] font-normal text-white sm:text-5xl">
                  {activeSkill.name}
                </h3>
                <p className="mt-3.5 max-w-[390px] font-sans text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
                  {activeSkill.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-dashed border-white/12 pt-4">
                <span className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                  USED IN:
                </span>
                {activeSkill.appliedIn.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] tracking-[0.05em] text-neutral-200 uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right 3D Mechanical Keycap Deck (Three.js PBR Canvas with CSS Fallback) */}
            <div className="flex items-center justify-center lg:col-span-7">
              {webglAvailable ? (
                <ThreeKeyboardCanvas
                  skills={SKILL_KEYS}
                  selectedId={selectedId}
                  hoveredId={hoveredId}
                  onSelect={handlePress}
                  onHoverChange={handleHoverChange}
                  onContextUnavailable={handleContextUnavailable}
                />
              ) : (
                <div className="flex h-[280px] items-center justify-center py-6 sm:h-[340px] sm:py-10 lg:h-[370px] lg:py-8">
                  <div className="origin-center scale-[0.72] sm:scale-[0.9] lg:scale-100">
                    <div
                      onMouseLeave={() => setHoveredId(null)}
                      className="rounded-[28px] border border-white/[0.09] bg-[#16161b] p-4 sm:p-5"
                      style={{
                        transform: 'perspective(1300px) rotateX(48deg) rotateZ(-28deg)',
                        boxShadow:
                          '12px 18px 0px #070709, 14px 21px 0px rgba(255,255,255,0.04), 26px 40px 64px rgba(0, 0, 0, 0.9)',
                      }}
                    >
                      <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                        {SKILL_KEYS.map((skill) => {
                          const isPressed = activeSkill.id === skill.id
                          return (
                            <div
                              key={skill.id}
                              className="size-[52px] rounded-[13px] bg-[#08080a] p-[3px] shadow-[inset_0_3px_7px_rgba(0,0,0,0.95)] sm:size-[60px]"
                            >
                              <button
                                type="button"
                                aria-label={skill.name}
                                aria-pressed={selectedId === skill.id}
                                onMouseEnter={() => handleHoverChange(skill.id)}
                                onFocus={() => setHoveredId(skill.id)}
                                onBlur={() => setHoveredId(null)}
                                onClick={() => handlePress(skill.id)}
                                className={`flex h-full w-full items-center justify-center rounded-[11px] transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] select-none ${
                                  isPressed ? 'ring-1 ring-white/55' : 'hover:brightness-110'
                                }`}
                                style={{
                                  background: skill.topBg,
                                  color: skill.inkColor,
                                  transform: isPressed
                                    ? 'translate(0px, 0px)'
                                    : 'translate(-4px, -7px)',
                                  boxShadow: isPressed
                                    ? `1px 1px 0px ${skill.skirtColor}, 2px 3px 6px rgba(0, 0, 0, 0.7), inset 0 1px 2px rgba(0, 0, 0, 0.25)`
                                    : `4px 7px 0px ${skill.skirtColor}, 7px 11px 16px rgba(0, 0, 0, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.35)`,
                                }}
                              >
                                {skill.renderIcon()}
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Accessible Quick-Select Key Strip & Footer Status */}
          <div className="relative z-10 mt-4 border-t border-white/10 pt-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Quick select skill key"
            >
              {SKILL_KEYS.map((skill) => {
                const isActive = activeSkill.id === skill.id
                return (
                  <button
                    key={skill.id}
                    type="button"
                    aria-label={skill.name}
                    aria-pressed={selectedId === skill.id}
                    onMouseEnter={() => handleHoverChange(skill.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(skill.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => handlePress(skill.id)}
                    className={`rounded-md border px-2 py-1 font-mono text-[10px] tracking-[0.06em] uppercase transition-colors ${
                      isActive
                        ? 'border-white/40 bg-white text-[#0a0a0a]'
                        : 'border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {skill.shortLabel}
                  </button>
                )
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] text-neutral-400 uppercase">
              <span>ACTIVE KEY // {activeSkill.shortLabel}</span>
              <span>HOVER OR CLICK 3D KEYCAPS TO DEPRESS &amp; INSPECT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
