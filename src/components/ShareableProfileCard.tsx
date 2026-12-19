import { Copy, Download, Share2 } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import {
  copyProfileCardImageToClipboard,
  generateProfileCardJpgBlob,
  triggerJpgDownload,
} from '../utils/exportProfileCardJpg'
import { DotChevronRight, DotExternalIcon } from './DotIcons'

const CARD_STACK = ['REACT', 'NODE.JS', 'MONGODB', 'TAILWIND', 'FRAMER MOTION']

interface ShareProfileSectionProps {
  onOpenResume: () => void
}

export function ShareableProfileCard() {
  const [copiedUrl, setCopiedUrl] = useState(false)
  const [exportState, setExportState] = useState<
    'idle' | 'working' | 'copied' | 'shared' | 'saved' | 'error'
  >('idle')

  const shareUrl = PROFILE.websiteUrl
  const displayHost = shareUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  const resetExportSoon = () => {
    window.setTimeout(() => setExportState('idle'), 2200)
  }

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedUrl(true)
      window.setTimeout(() => setCopiedUrl(false), 2000)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  const handleCopyJpg = async () => {
    if (exportState === 'working') return
    setExportState('working')
    try {
      await copyProfileCardImageToClipboard()
      setExportState('copied')
      resetExportSoon()
    } catch {
      // Fallback: download JPG if browser clipboard image write is blocked
      try {
        const blob = await generateProfileCardJpgBlob()
        triggerJpgDownload(blob, 'harsh-n-patel-card.jpg')
        setExportState('saved')
      } catch {
        setExportState('error')
      }
      resetExportSoon()
    }
  }

  const handleDownloadJpg = async () => {
    if (exportState === 'working') return
    setExportState('working')
    try {
      const blob = await generateProfileCardJpgBlob()
      triggerJpgDownload(blob, 'harsh-n-patel-card.jpg')
      setExportState('saved')
    } catch {
      setExportState('error')
    }
    resetExportSoon()
  }

  const handleShareAsJpg = async () => {
    if (exportState === 'working') return
    setExportState('working')
    try {
      const blob = await generateProfileCardJpgBlob()
      const file = new File([blob], 'harsh-n-patel-card.jpg', { type: 'image/jpeg' })

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        typeof navigator.share === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: `${PROFILE.name} — Full-Stack MERN Developer`,
            text: `Developer Card · ${shareUrl}`,
          })
          setExportState('shared')
          resetExportSoon()
          return
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            setExportState('idle')
            return
          }
        }
      }

      // Desktop fallback when native file share sheet is unavailable
      triggerJpgDownload(blob, 'harsh-n-patel-card.jpg')
      setExportState('saved')
    } catch {
      setExportState('error')
    }
    resetExportSoon()
  }

  const shareLabel =
    exportState === 'working'
      ? 'PREPARING JPG...'
      : exportState === 'shared'
        ? 'SHARED JPG'
        : exportState === 'saved'
          ? 'SAVED AS JPG'
          : exportState === 'error'
            ? 'TRY AGAIN'
            : 'SHARE AS JPG'

  const copyJpgLabel = exportState === 'copied' ? 'COPIED JPG' : 'COPY JPG'

  return (
    <div
      className="relative w-full max-w-[460px] overflow-hidden rounded-[22px] border border-white/12 bg-[#0d0d0f] p-5 text-white shadow-[0_24px_64px_rgba(0,0,0,0.45)] sm:p-6"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Subtle Inner Corner Viewfinder Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 size-2.5 border-l border-t border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 size-2.5 border-r border-t border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 size-2.5 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 size-2.5 border-b border-r border-white/25"
      />

      {/* Top Status Pill + ID */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
          <span
            className="size-2 rounded-full bg-[#d71921] animate-pulse-dot"
            aria-hidden="true"
          />
          <span className="font-mono text-[10.5px] tracking-[0.08em] text-white uppercase">
            OPEN TO WORK · 2026
          </span>
        </span>

        <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-400 uppercase">
          ID // HNP-01
        </span>
      </div>

      {/* Portrait & Identity */}
      <div className="relative z-10 mt-6 flex items-center gap-4 sm:gap-5">
        <div className="relative shrink-0">
          <img
            src={PROFILE.portraitUrl}
            alt={PROFILE.name}
            className="size-20 rounded-2xl object-cover object-top ring-1 ring-white/20 sm:size-[88px]"
          />
        </div>

        <div className="min-w-0">
          <h3 className="font-editorial text-[2rem] leading-none font-normal text-white sm:text-[2.25rem]">
            {PROFILE.name}
          </h3>
          <p className="mt-1.5 font-sans text-sm font-normal text-neutral-200">
            Full-Stack MERN Developer
          </p>
          <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.08em] text-neutral-400 uppercase">
            VADODARA, IN · NIXAFIN INTERN
          </p>
        </div>
      </div>

      {/* Education & Credentials Readout */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
            EDUCATION
          </p>
          <p className="mt-1.5 font-mono text-xs font-medium tracking-[0.04em] text-white uppercase">
            PARUL UNIV · BCA &apos;27
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
            CREDENTIALS
          </p>
          <p className="mt-1.5 font-mono text-xs font-medium tracking-[0.04em] text-white uppercase">
            AWS ML 97% · LLM 73%
          </p>
        </div>
      </div>

      {/* Core Stack Pills */}
      <div className="relative z-10 mt-5 flex flex-wrap gap-2">
        {CARD_STACK.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[10.5px] tracking-[0.05em] text-neutral-200 uppercase"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Bottom QR & JPG Share/Copy Dock */}
      <div className="relative z-10 mt-6 flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
        <div className="size-[86px] shrink-0 overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.35)]">
          <img
            src="/images/id-qrcode.png"
            alt="Scan to open Harsh N Patel portfolio"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-400 uppercase">
            SCAN OR EXPORT CARD
          </p>
          <div className="mt-1 flex items-center gap-2">
            <p className="min-w-0 truncate font-mono text-xs font-medium text-white">
              {displayHost}
            </p>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="shrink-0 rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] tracking-[0.05em] text-neutral-300 uppercase transition-colors hover:border-white/35 hover:text-white"
            >
              {copiedUrl ? 'COPIED' : 'COPY'}
            </button>
          </div>

          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={handleShareAsJpg}
              disabled={exportState === 'working'}
              className="flex h-9 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#f4f4f5] px-4 font-mono text-[11px] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase transition-opacity hover:opacity-85 disabled:opacity-60 sm:text-xs"
            >
              <Share2 size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{shareLabel}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyJpg}
                disabled={exportState === 'working'}
                className="flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-2.5 font-mono text-[10.5px] font-medium tracking-[0.05em] text-white uppercase transition-colors hover:border-white/30 hover:bg-white/10 disabled:opacity-60"
              >
                <Copy size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>{copyJpgLabel}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJpg}
                disabled={exportState === 'working'}
                className="flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-2.5 font-mono text-[10.5px] font-medium tracking-[0.05em] text-white uppercase transition-colors hover:border-white/30 hover:bg-white/10 disabled:opacity-60"
              >
                <Download size={13} strokeWidth={1.85} aria-hidden="true" />
                <span>SAVE JPG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ShareProfileSection({ onOpenResume }: ShareProfileSectionProps) {
  return (
    <section
      id="share-card"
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
              SHAREABLE PROFILE CARD
            </span>
          </span>

          <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-500 uppercase">
            ID // HNP-01 · PORTABLE SPEC
          </span>
        </div>

        {/* 12-Col Asymmetric Showcase */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-10 md:grid-cols-12">
          <div data-gsap="reveal" className="md:col-span-6 lg:col-span-5">
            <h2 className="font-editorial text-4xl leading-[1.06] font-normal text-[#0a0a0a] sm:text-[2.75rem] lg:text-[3.1rem]">
              Carry the portfolio in one <span className="italic">shareable card.</span>
            </h2>
            <p className="mt-4 max-w-[440px] font-sans text-[15px] leading-relaxed text-neutral-600">
              Built for quick sharing with hiring managers and engineering teams—scan the QR code,
              copy the live URL, or share, copy, and download this card as a high-res image.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0a0a0a] px-5 font-mono text-xs font-medium tracking-[0.06em] text-white uppercase transition-opacity hover:opacity-85"
              >
                <span>OPEN LIVE SITE</span>
                <DotExternalIcon size={13} />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-black/15 bg-white px-5 font-mono text-xs font-medium tracking-[0.06em] text-[#0a0a0a] uppercase transition-colors hover:border-black/35"
              >
                <span>RESUME SPEC</span>
                <DotChevronRight size={14} />
              </button>
            </div>
          </div>

          <div
            data-gsap="reveal"
            className="flex justify-center md:col-span-6 md:justify-end lg:col-span-7"
          >
            <ShareableProfileCard />
          </div>
        </div>
      </div>
    </section>
  )
}
