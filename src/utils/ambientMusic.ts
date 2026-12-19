/**
 * Generates a minimalist ambient electronic soundtrack loop ("GLYPH 01")
 * using Web Audio API (warm low-passed pad chords + delayed sine arpeggio).
 * Zero external MP3 dependencies, seamless loop, smooth fade in/out.
 */
const CHORDS_HZ = [
  // Dm9
  [146.83, 174.61, 220.0, 261.63, 329.63],
  // BbMaj7
  [116.54, 174.61, 220.0, 261.63, 293.66],
  // Fmaj7
  [174.61, 220.0, 261.63, 329.63, 392.0],
  // Cadd9
  [130.81, 196.0, 246.94, 293.66, 329.63],
]

const ARP_NOTES_HZ = [
  523.25, 659.25, 587.33, 440.0, 523.25, 659.25, 698.46, 587.33,
  466.16, 587.33, 659.25, 523.25, 440.0, 523.25, 587.33, 392.0,
]

class AmbientMusicPlayer {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private delayNode: DelayNode | null = null
  private playing = false
  private muted = false
  private stepTimer: number | null = null
  private stepIndex = 0
  private loopDurationMs = 16000
  private elapsedMs = 0
  private lastTickAt = 0

  private ensureGraph(): boolean {
    if (typeof window === 'undefined') return false
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return false
      this.ctx = new AudioCtx()

      const master = this.ctx.createGain()
      master.gain.setValueAtTime(0, this.ctx.currentTime)
      master.connect(this.ctx.destination)
      this.masterGain = master

      // Warm echo feedback loop for ambient arpeggio & pads
      const delay = this.ctx.createDelay(1.0)
      delay.delayTime.setValueAtTime(0.375, this.ctx.currentTime)

      const feedback = this.ctx.createGain()
      feedback.gain.setValueAtTime(0.36, this.ctx.currentTime)

      const echoFilter = this.ctx.createBiquadFilter()
      echoFilter.type = 'lowpass'
      echoFilter.frequency.setValueAtTime(1150, this.ctx.currentTime)

      delay.connect(echoFilter)
      echoFilter.connect(feedback)
      feedback.connect(delay)
      echoFilter.connect(master)

      this.delayNode = delay
    }
    return true
  }

  start(): boolean {
    if (!this.ensureGraph() || !this.ctx || !this.masterGain) return false
    if (this.playing) return true

    const begin = () => {
      if (!this.ctx || !this.masterGain) return
      const now = this.ctx.currentTime
      const targetGain = this.muted ? 0 : 0.24
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
      this.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.4)

      this.playing = true
      this.lastTickAt = performance.now()
      this.scheduleStep()
      this.stepTimer = window.setInterval(() => this.scheduleStep(), 357)
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx
        .resume()
        .then(begin)
        .catch(() => {})
    } else {
      begin()
    }
    return true
  }

  pause() {
    this.playing = false
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer)
      this.stepTimer = null
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.22)
    }
  }

  setMuted(mute: boolean) {
    this.muted = mute
    if (this.ctx && this.masterGain && this.playing) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
      this.masterGain.gain.linearRampToValueAtTime(mute ? 0 : 0.24, now + 0.15)
    }
  }

  getProgressPercent(): number {
    if (this.playing) {
      const now = performance.now()
      const dt = now - this.lastTickAt
      this.lastTickAt = now
      this.elapsedMs = (this.elapsedMs + dt) % this.loopDurationMs
    }
    return (this.elapsedMs / this.loopDurationMs) * 100
  }

  private scheduleStep() {
    if (!this.playing || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return

    const step = this.stepIndex++
    // Trigger lush chord swell every 11 steps (~3.9s)
    if (step % 11 === 0) {
      const chordIdx = Math.floor(step / 11) % CHORDS_HZ.length
      this.playChord(CHORDS_HZ[chordIdx] ?? CHORDS_HZ[0])
    }

    // Trigger soft plucked arp note on rhythmic pattern
    if (step % 2 === 0 || step % 5 === 0) {
      const note = ARP_NOTES_HZ[step % ARP_NOTES_HZ.length] ?? 523.25
      this.playPluck(note)
    }

    // Subtle sub pulse on downbeats
    if (step % 4 === 0) {
      this.playSubPulse()
    }
  }

  private playChord(freqs: number[]) {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(760, now)
    filter.frequency.linearRampToValueAtTime(1120, now + 1.8)
    filter.frequency.linearRampToValueAtTime(640, now + 3.9)

    const env = this.ctx.createGain()
    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.11, now + 1.1)
    env.gain.exponentialRampToValueAtTime(0.0005, now + 4.1)

    filter.connect(env)
    env.connect(this.masterGain)
    if (this.delayNode) env.connect(this.delayNode)

    freqs.forEach((f, idx) => {
      if (!this.ctx) return
      const osc = this.ctx.createOscillator()
      osc.type = idx === 0 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(f, now)
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now)
      osc.connect(filter)
      osc.start(now)
      osc.stop(now + 4.15)
    })
  }

  private playPluck(freq: number) {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.085, now + 0.015)
    env.gain.exponentialRampToValueAtTime(0.0002, now + 0.65)

    osc.connect(env)
    env.connect(this.masterGain)
    if (this.delayNode) env.connect(this.delayNode)

    osc.start(now)
    osc.stop(now + 0.7)
  }

  private playSubPulse() {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(68, now)
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.24)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.14, now + 0.01)
    env.gain.exponentialRampToValueAtTime(0.0002, now + 0.32)

    osc.connect(env)
    env.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.35)
  }

  dispose() {
    this.pause()
    if (this.ctx) {
      void this.ctx.close().catch(() => {})
      this.ctx = null
      this.masterGain = null
      this.delayNode = null
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer()
