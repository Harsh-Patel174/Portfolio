import gsap from 'gsap'
import Lenis from 'lenis'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ContactSection } from './components/ContactSection'
import { CredentialsSplit } from './components/CredentialsSplit'
import { DisciplineGrid } from './components/DisciplineGrid'
import { ExperienceBand } from './components/ExperienceBand'
import { FeaturedProjects } from './components/FeaturedProjects'
import { FloatingHeader } from './components/FloatingHeader'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { InteractiveLabStage } from './components/InteractiveLabStage'
import { LoadingScreen } from './components/LoadingScreen'
import { ConnectModal, ProjectModal, ResumeModal, ShareCardModal } from './components/Modals'
import { NothingScrollbar } from './components/NothingScrollbar'
import { RealtimeShowcase } from './components/RealtimeShowcase'
import { TelemetryStage } from './components/TelemetryStage'
import { ViewfinderCursor } from './components/ViewfinderCursor'
import type { ProjectItem } from './data/portfolioData'
import { initScrollAnimations, ScrollTrigger } from './utils/scrollAnimations'
import { scrollSound } from './utils/scrollSound'

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [connectOpen, setConnectOpen] = useState(false)
  const [shareCardOpen, setShareCardOpen] = useState(false)
  const [booting, setBooting] = useState(true)
  const [showGrid, setShowGrid] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio_scroll_sound')
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })
  const lenisRef = useRef<Lenis | null>(null)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const anyModalOpenRef = useRef(false)

  // Compute Nothing-style mathematical --cell-size based on viewport width
  useEffect(() => {
    const updateGridCell = () => {
      const w = window.innerWidth
      const cols = w >= 768 ? 12 : 6
      const cell = Math.max(48, (w - 64) / cols)
      document.documentElement.style.setProperty('--cell-size', `${cell.toFixed(4)}px`)
      ScrollTrigger.refresh()
    }
    updateGridCell()
    window.addEventListener('resize', updateGridCell)
    return () => window.removeEventListener('resize', updateGridCell)
  }, [])

  // Sync scroll sound engine preference & unlock AudioContext on first user gesture
  useEffect(() => {
    scrollSound.setEnabled(soundEnabled)
    try {
      window.localStorage.setItem('portfolio_scroll_sound', String(soundEnabled))
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled])

  useEffect(() => {
    const unlock = () => {
      scrollSound.tryUnlock()
    }
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (!target) return
      if (target.closest('[data-sound-toggle="true"]')) return

      const interactive = target.closest(
        'a, button, select, [role="button"], [data-card="true"], label, input, textarea',
      )
      if (!interactive) return

      const ariaLabel = interactive.getAttribute('aria-label')?.toLowerCase() ?? ''
      if (ariaLabel.includes('close')) {
        scrollSound.playClick('close')
      } else if (interactive.hasAttribute('data-card')) {
        scrollSound.playClick('card')
      } else {
        scrollSound.playClick('default')
      }
    }

    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlock, { passive: true })
    window.addEventListener('click', onGlobalClick, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('click', onGlobalClick)
      scrollSound.dispose()
    }
  }, [])

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger & scroll sound detents
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis

    const sectionIds = [
      'hero',
      'experience',
      'skills',
      'work',
      'realtime',
      'lab',
      'credentials',
      'contact',
    ]
    let lastScrollY = window.scrollY

    lenis.on('scroll', () => {
      ScrollTrigger.update()
      if (anyModalOpenRef.current) return

      const currentY = window.scrollY
      const delta = currentY - lastScrollY
      lastScrollY = currentY

      scrollSound.onScroll(currentY, delta)

      const mid = window.innerHeight * 0.45
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom >= mid) {
          scrollSound.onSectionEnter(id)
          break
        }
      }
    })

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    const cleanupAnimations = rootRef.current ? initScrollAnimations(rootRef.current) : undefined
    ScrollTrigger.refresh()

    return () => {
      cleanupAnimations?.()
      gsap.ticker.remove(onTick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis, lock html/body scroll, and prevent wheel chaining past modal boundaries
  const anyModalOpen = Boolean(selectedProject || resumeOpen || connectOpen || shareCardOpen)
  const lockViewportScroll = anyModalOpen || booting
  useEffect(() => {
    anyModalOpenRef.current = lockViewportScroll
    const lenis = lenisRef.current
    if (!lockViewportScroll) {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      lenis?.start()
      return
    }

    lenis?.stop()
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (gap > 0) {
      document.body.style.paddingRight = `${gap}px`
    }

    const onWheel = (e: WheelEvent) => {
      const target = e.target instanceof Element ? e.target : null
      const panel = target?.closest<HTMLElement>('[data-modal-scroll="true"]')
      if (!panel) {
        e.preventDefault()
        return
      }
      const atTop = panel.scrollTop <= 0 && e.deltaY < 0
      const atBottom = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1 && e.deltaY > 0
      if (atTop || atBottom) {
        e.preventDefault()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', onWheel)
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      lenis?.start()
    }
  }, [lockViewportScroll])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -24 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      scrollSound.setEnabled(next)
      if (next) {
        scrollSound.playToggleClick()
      }
      return next
    })
  }, [])

  const handleBootComplete = useCallback(() => {
    setBooting(false)
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [])

  return (
    <div ref={rootRef} className="relative min-h-screen text-[#0a0a0a]">
      {booting && <LoadingScreen onComplete={handleBootComplete} />}
      <ViewfinderCursor />
      <NothingScrollbar hidden={anyModalOpen || booting} />
      {/* Global architectural dot grid behind all content */}
      {showGrid && <div className="dot-grid-overlay" aria-hidden="true" />}

      <FloatingHeader
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenResume={() => setResumeOpen(true)}
        onOpenConnect={() => setConnectOpen(true)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onNavigateSection={scrollToSection}
      />

      <main className="relative z-10">
        <HeroSection
          onExploreWork={() => scrollToSection('work')}
          onOpenConnect={() => setConnectOpen(true)}
        />
        <ExperienceBand onOpenResume={() => setResumeOpen(true)} />
        <DisciplineGrid />
        <TelemetryStage onOpenConnect={() => setConnectOpen(true)} />
        <FeaturedProjects onSelectProject={(proj) => setSelectedProject(proj)} />
        <RealtimeShowcase onSelectProject={(proj) => setSelectedProject(proj)} />
        <InteractiveLabStage />
        <CredentialsSplit onOpenResume={() => setResumeOpen(true)} />
        <ContactSection />
      </main>

      <Footer
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((prev) => !prev)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onOpenResume={() => setResumeOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <ProjectModal
        key={selectedProject?.id ?? 'none'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ConnectModal
        open={connectOpen}
        onClose={() => setConnectOpen(false)}
        onOpenShareCard={() => setShareCardOpen(true)}
      />
      <ShareCardModal open={shareCardOpen} onClose={() => setShareCardOpen(false)} />
    </div>
  )
}

export default App
