/**
 * Synthesizes subtle Nothing OS / mechanical rotary-detent scroll & click sounds via Web Audio API.
 * Strictly respects browser autoplay activation so zero console warnings are emitted.
 */
class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = true
  private lastTickTime = 0
  private lastClickTime = 0
  private lastSectionId = ''
  private lastStep = -1

  setEnabled(value: boolean) {
    this.enabled = value
    if (value) {
      this.tryUnlock()
    }
  }

  isEnabled() {
    return this.enabled
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    return this.ctx
  }

  /**
   * Lazily initializes or resumes AudioContext only when browser reports user activation.
   */
  tryUnlock(): boolean {
    if (!this.enabled || typeof window === 'undefined') return false

    const hasActivation =
      typeof navigator !== 'undefined' &&
      'userActivation' in navigator &&
      (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
        ?.hasBeenActive

    if (!this.ctx) {
      if (!hasActivation) return false
      if (!this.ensureContext()) return false
    }

    if (this.ctx && this.ctx.state === 'suspended' && hasActivation) {
      void this.ctx.resume().catch(() => {})
    }

    return this.ctx?.state === 'running'
  }

  /**
   * Plays a brief 14ms mechanical detent tick on scroll increments.
   */
  onScroll(scrollY: number, deltaY: number) {
    if (!this.enabled) return
    if (!this.tryUnlock() || !this.ctx || this.ctx.state !== 'running') return

    const step = Math.floor(scrollY / 96)
    if (step === this.lastStep) return
    this.lastStep = step

    const nowMs = performance.now()
    if (nowMs - this.lastTickTime < 42) return
    this.lastTickTime = nowMs

    const speed = Math.min(1, Math.abs(deltaY) / 140)
    const freq = deltaY < 0 ? 1850 + speed * 420 : 1420 + speed * 360
    this.triggerTick(freq, 0.032 + speed * 0.018, 0.016)
  }

  /**
   * Plays a soft secondary harmonic click when crossing into a new section.
   */
  onSectionEnter(sectionId: string) {
    if (!this.enabled || sectionId === this.lastSectionId) return
    this.lastSectionId = sectionId
    if (!this.tryUnlock() || !this.ctx || this.ctx.state !== 'running') return
    this.triggerTick(880, 0.025, 0.028)
  }

  /**
   * Plays a crisp two-part mechanical micro-switch click on interactive element clicks.
   */
  playClick(variant: 'default' | 'card' | 'close' = 'default') {
    if (!this.enabled) return
    const nowMs = performance.now()
    if (nowMs - this.lastClickTime < 35) return
    this.lastClickTime = nowMs

    const ctx = this.ensureContext()
    if (!ctx) return

    const emit = () => {
      if (variant === 'close') {
        this.triggerTick(1350, 0.04, 0.018)
        this.triggerBodyThud(260, 0.028, 0.022)
      } else if (variant === 'card') {
        this.triggerTick(2400, 0.048, 0.014)
        this.triggerBodyThud(340, 0.032, 0.02)
      } else {
        this.triggerTick(2050, 0.042, 0.014)
        this.triggerBodyThud(310, 0.026, 0.018)
      }
    }

    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(emit)
        .catch(() => {})
      return
    }
    emit()
  }

  /**
   * Plays an immediate tactile confirmation click when toggling sound on.
   */
  playToggleClick() {
    const ctx = this.ensureContext()
    if (!ctx) return
    const emit = () => {
      this.triggerTick(2100, 0.048, 0.018)
      this.triggerBodyThud(340, 0.03, 0.02)
    }
    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(emit)
        .catch(() => {})
      return
    }
    emit()
  }

  private triggerTick(freq: number, peakGain: number, durationSec: number) {
    if (!this.ctx || this.ctx.state !== 'running') return

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const filter = this.ctx.createBiquadFilter()
    const gain = this.ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 0.35), now + durationSec)

    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(freq, now)
    filter.Q.setValueAtTime(1.8, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.002)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start(now)
    osc.stop(now + durationSec + 0.004)
  }

  private triggerBodyThud(freq: number, peakGain: number, durationSec: number) {
    if (!this.ctx || this.ctx.state !== 'running') return

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(95, now + durationSec)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.0015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

    osc.connect(gain)
    gain.connect(this.ctx.destination)

    osc.start(now)
    osc.stop(now + durationSec + 0.004)
  }

  dispose() {
    if (this.ctx) {
      void this.ctx.close().catch(() => {})
      this.ctx = null
    }
  }
}

export const scrollSound = new SoundEngine()
