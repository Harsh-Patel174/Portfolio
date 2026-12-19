import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Registers Nothing-inspired GSAP entrance, stagger, and scrubbed parallax animations.
 * Uses gsap.matchMedia to honor prefers-reduced-motion and clean up cleanly under StrictMode.
 */
export function initScrollAnimations(scope: HTMLElement) {
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      // 1. Hero Entrance Timeline (above the fold)
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.8 },
      })

      heroTl
        .from('[data-gsap="hero-eyebrow"]', {
          y: 18,
          opacity: 0,
          clearProps: 'opacity,transform',
        })
        .from(
          '[data-gsap="hero-title"]',
          {
            y: 32,
            opacity: 0,
            duration: 0.9,
            clearProps: 'opacity,transform',
          },
          '-=0.6',
        )
        .from(
          '[data-gsap="hero-copy"]',
          {
            y: 22,
            opacity: 0,
            clearProps: 'opacity,transform',
          },
          '-=0.65',
        )
        .from(
          '[data-gsap="hero-ctas"]',
          {
            y: 18,
            opacity: 0,
            clearProps: 'opacity,transform',
          },
          '-=0.65',
        )
        .from(
          '[data-gsap="hero-portrait"]',
          {
            y: 24,
            scale: 0.97,
            opacity: 0,
            duration: 1,
            clearProps: 'opacity,transform',
          },
          0.1,
        )
        .from(
          '[data-gsap="hero-telemetry"] > div',
          {
            y: 16,
            opacity: 0,
            stagger: 0.08,
            duration: 0.6,
            clearProps: 'opacity,transform',
          },
          '-=0.55',
        )

      // 2. Single-block section reveals
      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })

      // 3. Stage / Dark showcase scale-rise reveals
      gsap.utils.toArray<HTMLElement>('[data-gsap="stage"]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          scale: 0.982,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })

      // 4. Staggered card / item groups
      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap-item]')
        if (!items.length) return

        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        })
      })

      // 5. Scrubbed ambient dot-matrix parallax inside dark stages
      gsap.utils.toArray<HTMLElement>('[data-gsap="parallax-dots"]').forEach((dots) => {
        const parent = dots.parentElement
        if (!parent) return
        gsap.fromTo(
          dots,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: parent,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, scope)

    return () => ctx.revert()
  })

  return () => mm.revert()
}

export { ScrollTrigger }
