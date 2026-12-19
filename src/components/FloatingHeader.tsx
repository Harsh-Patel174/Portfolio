import { useEffect, useRef, useState } from 'react'
import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import {
  DotChevronRight,
  DotClose,
  DotMenu,
  DotResumeIcon,
  DotUserIcon,
  DotVolumeOffIcon,
  DotVolumeOnIcon,
} from './DotIcons'
import { ProjectSchematic } from './CardSchematics'

interface FloatingHeaderProps {
  soundEnabled: boolean
  onToggleSound: () => void
  onOpenResume: () => void
  onOpenConnect: () => void
  onSelectProject: (project: ProjectItem) => void
  onNavigateSection: (sectionId: string) => void
}

const NAV_LINKS = [
  { label: 'WORK', target: 'work', hasDropdown: true },
  { label: 'SKILLS', target: 'skills', hasDropdown: false },
  { label: 'EXPERIENCE', target: 'experience', hasDropdown: false },
  { label: 'LAB', target: 'lab', hasDropdown: false },
  { label: 'CONTACT', target: 'contact', hasDropdown: false },
]

export function FloatingHeader({
  soundEnabled,
  onToggleSound,
  onOpenResume,
  onOpenConnect,
  onSelectProject,
  onNavigateSection,
}: FloatingHeaderProps) {
  const [hidden, setHidden] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const lastYRef = useRef(0)
  const closeTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      if (megaOpen || mobileMenuOpen) {
        setHidden(false)
        lastYRef.current = y
        return
      }
      if (y > 120 && y > lastYRef.current + 6) {
        setHidden(true)
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setHidden(false)
      }
      lastYRef.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [megaOpen, mobileMenuOpen])

  const openMega = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current)
    setMegaOpen(true)
  }

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current)
    closeTimeoutRef.current = window.setTimeout(() => setMegaOpen(false), 140)
  }

  const handleNavClick = (target: string) => {
    setMegaOpen(false)
    setMobileMenuOpen(false)
    onNavigateSection(target)
  }

  const featuredThree = PROJECTS.slice(0, 3)

  return (
    <header
      className={`fixed left-0 right-0 top-2 z-50 px-2 transition-transform duration-300 ease-in-out ${
        hidden ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto max-w-[45rem]">
        {/* Primary Frosted Bar */}
        <div
          className="frost-white-80 flex h-[50px] items-center justify-between rounded px-4 text-[#0a0a0a]"
          onMouseLeave={scheduleCloseMega}
        >
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="font-ndot text-[15px] font-extrabold tracking-wider text-[#0a0a0a] transition-opacity hover:opacity-70"
            aria-label="Harsh Patel Home"
          >
            HARSH ( P )
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="nav-dim-group hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => (item.hasDropdown ? openMega() : setMegaOpen(false))}
                onFocus={() => (item.hasDropdown ? openMega() : setMegaOpen(false))}
                onClick={() => handleNavClick(item.target)}
                className="font-tech text-[13px] leading-[1.25] text-[#0a0a0a] transition-opacity duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-sound-toggle="true"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Sound: On' : 'Sound: Off'}
              className="relative flex size-7 items-center justify-center rounded text-[#0a0a0a] transition-opacity hover:opacity-60"
            >
              {soundEnabled ? <DotVolumeOnIcon size={16} /> : <DotVolumeOffIcon size={16} />}
              {soundEnabled && (
                <span
                  aria-hidden="true"
                  className="absolute right-0.5 top-0.5 size-1.5 rounded-full bg-[#d71921]"
                />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Open Resume Spec Sheet"
              title="Resume Spec Sheet"
              className="flex size-7 items-center justify-center rounded text-[#0a0a0a] transition-opacity hover:opacity-60"
            >
              <DotResumeIcon size={16} />
            </button>
            <button
              type="button"
              onClick={onOpenConnect}
              aria-label="Quick Connect & Profiles"
              title="Quick Connect"
              className="flex size-7 items-center justify-center rounded text-[#0a0a0a] transition-opacity hover:opacity-60"
            >
              <DotUserIcon size={16} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex size-7 items-center justify-center rounded text-[#0a0a0a] transition-transform duration-200 hover:opacity-60 md:hidden"
            >
              <span
                className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileMenuOpen ? 'rotate-90 scale-95' : 'rotate-0 scale-100'
                }`}
              >
                {mobileMenuOpen ? <DotClose size={16} /> : <DotMenu size={16} />}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Dropdown with Smooth Unroll Animation */}
        <div
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          aria-hidden={!megaOpen}
          className={`hidden origin-top transition-[grid-template-rows,opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid ${
            megaOpen
              ? 'visible mt-2 translate-y-0 grid-rows-[1fr] opacity-100'
              : 'invisible pointer-events-none mt-0 -translate-y-2 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden rounded-lg">
            <div className="frost-white-80 rounded-lg p-5 text-[#0a0a0a]">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-ndot text-xs tracking-wider text-neutral-600">
                  FEATURED BUILDS
                </span>
                <span className="font-tech text-[11px] text-neutral-500">
                  GITHUB / HARSH-PATEL174
                </span>
              </div>

              <div className="grid grid-cols-12 gap-3">
                {/* 3 Square Featured Project Tiles */}
                <div className="card-dim-group col-span-8 grid grid-cols-3 gap-2">
                  {featuredThree.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      tabIndex={megaOpen ? 0 : -1}
                      data-card="true"
                      onClick={() => {
                        setMegaOpen(false)
                        onSelectProject(proj)
                      }}
                      className="group flex flex-col text-left transition-opacity duration-200"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-lg bg-black/[0.05]">
                        <ProjectSchematic type={proj.schematic} compact />
                      </div>
                      <span className="mt-2 font-tech text-[11px] text-[#0a0a0a]">
                        {proj.shortLabel}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Right Stacked Category Quick Links */}
                <div className="col-span-4 flex flex-col justify-between border-l border-black/10 pl-3">
                  <div className="nav-dim-group flex flex-col gap-1.5">
                    {[
                      { label: 'ALL PROJECTS', target: 'work' },
                      { label: 'COLLAB & MOTION', target: 'realtime' },
                      { label: 'INTERACTIVE LAB', target: 'lab' },
                      { label: 'CREDENTIALS', target: 'credentials' },
                    ].map((link) => (
                      <button
                        key={link.label}
                        type="button"
                        tabIndex={megaOpen ? 0 : -1}
                        onClick={() => handleNavClick(link.target)}
                        className="flex items-center justify-between rounded px-2 py-2 font-tech text-[12px] text-[#0a0a0a] transition-colors hover:bg-black/5"
                      >
                        <span>{link.label}</span>
                        <DotChevronRight size={14} />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    tabIndex={megaOpen ? 0 : -1}
                    onClick={() => {
                      setMegaOpen(false)
                      onOpenResume()
                    }}
                    className="mt-3 flex items-center justify-between rounded bg-[#0a0a0a] px-3 py-2 font-tech text-[11px] text-white transition-opacity hover:opacity-85"
                  >
                    <span>RESUME SPEC</span>
                    <DotChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Full-Height Frosted Drawer with Smooth Dropdown & Stagger Animation */}
        <div
          aria-hidden={!mobileMenuOpen}
          className={`grid origin-top transition-[grid-template-rows,opacity,transform,visibility] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            mobileMenuOpen
              ? 'visible mt-2 translate-y-0 grid-rows-[1fr] opacity-100'
              : 'invisible pointer-events-none mt-0 -translate-y-2 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden rounded-lg">
            <div className="frost-white-80 flex h-[calc(100svh-4.5rem)] flex-col justify-between rounded-lg p-6 text-[#0a0a0a]">
              <nav className="flex flex-col gap-5 pt-4">
                {NAV_LINKS.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => handleNavClick(item.target)}
                    style={{
                      transitionDelay: mobileMenuOpen ? `${50 + idx * 45}ms` : '0ms',
                    }}
                    className={`flex items-center justify-between border-b border-black/10 pb-4 text-left font-ndot text-2xl tracking-wide text-[#0a0a0a] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                    }`}
                  >
                    <span>{item.label}</span>
                    <DotChevronRight size={18} />
                  </button>
                ))}
              </nav>

              <div
                style={{
                  transitionDelay: mobileMenuOpen ? '260ms' : '0ms',
                }}
                className={`space-y-3 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                <button
                  type="button"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenResume()
                  }}
                  className="flex w-full items-center justify-between rounded bg-[#0a0a0a] px-4 py-3 font-tech text-xs text-white"
                >
                  <span>OPEN RESUME SPEC</span>
                  <DotChevronRight size={16} />
                </button>
                <button
                  type="button"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenConnect()
                  }}
                  className="flex w-full items-center justify-between rounded bg-black/10 px-4 py-3 font-tech text-xs text-[#0a0a0a]"
                >
                  <span>CONNECT / VADODARA, IN</span>
                  <DotChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
