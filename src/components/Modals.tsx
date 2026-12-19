import { useEffect, useState } from 'react'
import {
  DISCIPLINES,
  getComposeEmailUrl,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData'
import { ProjectSchematic } from './CardSchematics'
import { DotChevronRight, DotClose, DotExternalIcon } from './DotIcons'
import { ShareableProfileCard } from './ShareableProfileCard'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const gallery = project?.gallery

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (gallery && gallery.length > 0 && e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % gallery.length)
      } else if (gallery && gallery.length > 0 && e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, gallery, onClose])

  if (!project) return null

  const currentSlide = gallery && gallery.length > 0 ? gallery[activeSlide] ?? gallery[0] : null

  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-sm overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        data-modal-scroll="true"
        className="frost-white-intense max-h-[90vh] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-lg p-6 text-[#0a0a0a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-ndot text-xs tracking-wider text-neutral-500">
              {project.code} · {project.category}
            </p>
            <h3 className="mt-1 font-editorial text-3xl text-[#0a0a0a]">{project.title}</h3>
            <p className="mt-1 text-sm text-neutral-600">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex size-8 shrink-0 items-center justify-center rounded bg-black/5 hover:bg-black/10"
          >
            <DotClose size={16} />
          </button>
        </div>

        {currentSlide && gallery ? (
          <div className="mt-5 rounded-lg bg-black/[0.05] p-3 md:p-4">
            {/* View Tabs */}
            <div className="hide-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
              {gallery.map((item, idx) => {
                const isActive = idx === activeSlide
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`shrink-0 rounded px-2.5 py-1.5 font-tech text-[10px] transition-colors ${
                      isActive
                        ? 'bg-[#0a0a0a] text-white'
                        : 'bg-white text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} {item.label}
                  </button>
                )
              })}
            </div>

            {/* Active Gallery Frame */}
            <div className="overflow-hidden rounded-xl border border-black/10 bg-[#141414]">
              <div className="flex items-center justify-between border-b border-black/10 bg-[#fafafa] px-3.5 py-2 text-[#0a0a0a]">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#d71921]" />
                  <span className="font-tech text-[10px] text-neutral-600">
                    {project.shortLabel} // {currentSlide.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-tech text-[10px] text-neutral-500">
                    {String(activeSlide + 1).padStart(2, '0')} /{' '}
                    {String(gallery.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                    }
                    className="flex size-6 items-center justify-center rounded bg-black/5 text-[#0a0a0a] hover:bg-black/10"
                  >
                    <DotChevronRight size={12} className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                    className="flex size-6 items-center justify-center rounded bg-black/5 text-[#0a0a0a] hover:bg-black/10"
                  >
                    <DotChevronRight size={12} />
                  </button>
                </div>
              </div>

              <img
                src={currentSlide.src}
                alt={`${project.title} — ${currentSlide.label}`}
                className="block h-auto max-h-[360px] w-full bg-[#0f0f11] object-contain"
              />
            </div>

            <p className="mt-2.5 text-xs text-neutral-600">{currentSlide.caption}</p>
          </div>
        ) : (
          <div className="mt-5 w-full overflow-hidden rounded-lg bg-black/[0.04]">
            <ProjectSchematic type={project.schematic} />
          </div>
        )}

        <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">{project.summary}</p>

        <div className="mt-5">
          <p className="font-tech text-[11px] text-neutral-500">KEY ENGINEERING HIGHLIGHTS</p>
          <ul className="mt-2.5 space-y-2 border-l border-black/15 pl-4 text-sm text-neutral-700">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded bg-[#0a0a0a] px-2.5 py-1 font-tech text-[10px] text-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
          <span className="font-tech text-[11px] text-neutral-500">
            {project.context.toUpperCase()} · {project.year}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded bg-[#0a0a0a] px-4 font-tech text-xs text-white transition-opacity hover:opacity-85"
              >
                <span>LIVE DEMO</span>
                <DotExternalIcon size={14} />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex h-10 items-center gap-2 rounded px-4 font-tech text-xs transition-colors ${
                project.liveUrl
                  ? 'border border-black/15 bg-white text-[#0a0a0a] hover:bg-neutral-100'
                  : 'bg-[#0a0a0a] text-white transition-opacity hover:opacity-85'
              }`}
            >
              <span>VIEW SOURCE ON GITHUB</span>
              <DotExternalIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-sm overscroll-contain print:static print:inset-auto print:block print:bg-white print:p-0 print:backdrop-blur-none"
      role="dialog"
      aria-modal="true"
      aria-label="Harsh N Patel Resume Specification"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        data-modal-scroll="true"
        className="frost-white-intense max-h-[90vh] w-full max-w-[740px] overflow-y-auto overscroll-contain rounded-lg p-6 text-[#0a0a0a] md:p-8 print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:bg-white print:p-0 print:backdrop-blur-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4 print:border-b-0 print:pb-2">
          <div>
            <h3 className="font-editorial text-3xl text-[#0a0a0a]">{PROFILE.name}</h3>
            <p className="mt-1 font-tech text-[11px] text-neutral-600">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="mt-1 font-tech text-[10px] text-neutral-500 print:text-neutral-700">
              {PROFILE.phone} · {PROFILE.email} · github.com/{PROFILE.githubHandle} ·
              linkedin.com/in/harsh-patel3
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="flex size-8 items-center justify-center rounded bg-black/5 hover:bg-black/10 print:hidden"
          >
            <DotClose size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm print:mt-2 print:space-y-2.5">
          <div>
            <p className="font-tech text-[11px] text-neutral-500">EXPERIENCE</p>
            <div className="mt-2 rounded-lg bg-white p-4 print:mt-1 print:rounded-none print:border-0 print:px-0 print:py-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-[#0a0a0a]">{PROFILE.experience[0].role}</p>
                <span className="font-tech text-[10px] text-neutral-500">
                  {PROFILE.experience[0].period}
                </span>
              </div>
              <p className="text-xs text-neutral-600">{PROFILE.experience[0].company}</p>
              <ul className="mt-2 space-y-1 text-xs text-neutral-700">
                {PROFILE.experience[0].bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="font-tech text-[11px] text-neutral-500">EDUCATION</p>
            <div className="mt-2 rounded-lg bg-white p-4 print:mt-1 print:rounded-none print:border-0 print:px-0 print:py-1">
              <p className="font-medium text-[#0a0a0a]">{PROFILE.education.degree}</p>
              <p className="text-xs text-neutral-600">
                {PROFILE.education.institution} · {PROFILE.education.graduation} · CGPA{' '}
                {PROFILE.education.cgpa}
              </p>
            </div>
          </div>

          <div>
            <p className="font-tech text-[11px] text-neutral-500">TECHNICAL MATRIX</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3 print:mt-1 print:grid-cols-3">
              {DISCIPLINES.map((d) => (
                <div
                  key={d.id}
                  className="rounded-lg bg-white p-3.5 print:rounded-none print:border-0 print:px-0 print:py-1"
                >
                  <p className="font-tech text-[10px] text-neutral-500">{d.label}</p>
                  <p className="mt-1 text-xs text-neutral-800">{d.skills.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-tech text-[11px] text-neutral-500">KEY PROJECTS</p>
            <div className="mt-2 space-y-2 print:mt-1 print:space-y-1.5">
              {PROJECTS.filter((p) => p.id === 'aquapay' || p.id === 'collab' || p.id === 'ping').map(
                (proj) => (
                <div
                  key={proj.id}
                  className="rounded-lg bg-white p-3.5 text-xs print:rounded-none print:border-0 print:px-0 print:py-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-medium text-[#0a0a0a]">
                    <span>{proj.title}</span>
                    <span className="font-tech text-[9px] text-neutral-600">
                      {proj.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-neutral-700">{proj.tagline}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-tech text-[11px] text-neutral-500">CERTIFICATIONS</p>
            <div className="mt-2 space-y-2 print:mt-1 print:space-y-1.5">
              {PROFILE.certifications.map((c) => (
                <div
                  key={c.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-3 text-xs print:rounded-none print:border-0 print:px-0 print:py-1"
                >
                  <span className="font-medium text-[#0a0a0a]">
                    {c.issuer} — {c.title}
                  </span>
                  <span className="font-tech text-[10px] text-neutral-600">
                    {c.tier} ({c.score})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 print:hidden">
          <button
            type="button"
            onClick={() => {
              const prevTitle = document.title
              document.title = 'Harsh N Patel — Resume'
              const restore = () => {
                document.title = prevTitle
                window.removeEventListener('afterprint', restore)
              }
              window.addEventListener('afterprint', restore)
              window.print()
              window.setTimeout(restore, 1500)
            }}
            className="inline-flex h-10 items-center gap-2 rounded bg-[#0a0a0a] px-4 font-tech text-xs text-white hover:opacity-85"
          >
            <span>PRINT / SAVE AS PDF</span>
            <DotChevronRight size={14} />
          </button>
          <a
            href={getComposeEmailUrl()}
            target="_blank"
            rel="noreferrer"
            className="font-tech text-[11px] text-[#0a0a0a] underline underline-offset-4"
          >
            {PROFILE.email.toUpperCase()}
          </a>
        </div>
      </div>
    </div>
  )
}

interface ConnectModalProps {
  open: boolean
  onClose: () => void
  onOpenShareCard: () => void
}

export function ConnectModal({ open, onClose, onOpenShareCard }: ConnectModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      window.setTimeout(() => setCopiedField(null), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-sm overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label="Connect with Harsh N Patel"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        data-modal-scroll="true"
        className="frost-white-intense max-h-[90vh] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-lg p-6 text-[#0a0a0a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-ndot text-xs tracking-wider text-neutral-500">QUICK CONNECT</p>
            <h3 className="mt-1 font-editorial text-2xl text-[#0a0a0a]">{PROFILE.name}</h3>
            <p className="text-xs text-neutral-600">{PROFILE.location}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close connect dialog"
            className="flex size-8 items-center justify-center rounded bg-black/5 hover:bg-black/10"
          >
            <DotClose size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-2">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg bg-white px-4 py-3 font-tech text-xs text-[#0a0a0a] hover:bg-neutral-50"
          >
            <span>LINKEDIN / HARSH-PATEL3</span>
            <DotExternalIcon size={14} />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg bg-white px-4 py-3 font-tech text-xs text-[#0a0a0a] hover:bg-neutral-50"
          >
            <span>GITHUB / HARSH-PATEL174</span>
            <DotExternalIcon size={14} />
          </a>
          <a
            href={PROFILE.xUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg bg-white px-4 py-3 font-tech text-xs text-[#0a0a0a] hover:bg-neutral-50"
          >
            <span>X / @HSP17205</span>
            <DotExternalIcon size={14} />
          </a>
          <a
            href={getComposeEmailUrl()}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-between rounded-lg bg-white px-4 py-3 font-tech text-xs text-[#0a0a0a] hover:bg-neutral-50"
          >
            <span>{PROFILE.email.toUpperCase()}</span>
            <DotExternalIcon size={14} />
          </a>
          <button
            type="button"
            onClick={() => copy('phone', PROFILE.phone)}
            className="flex w-full items-center justify-between rounded-lg bg-white px-4 py-3 font-tech text-xs text-[#0a0a0a] hover:bg-neutral-50"
          >
            <span>{copiedField === 'phone' ? 'COPIED PHONE!' : PROFILE.phone}</span>
            <DotChevronRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenShareCard()
            }}
            className="mt-2 flex w-full items-center justify-between rounded-lg bg-[#0a0a0a] px-4 py-3 font-tech text-xs text-white transition-opacity hover:opacity-85"
          >
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
              <span>SHAREABLE PROFILE CARD</span>
            </span>
            <DotChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

interface ShareCardModalProps {
  open: boolean
  onClose: () => void
}

export function ShareCardModal({ open, onClose }: ShareCardModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label="Shareable Profile Card"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        data-modal-scroll="true"
        className="max-h-[92vh] w-full max-w-[460px] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shareable profile card"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121215]/95 px-3.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-white hover:text-[#0a0a0a]"
          >
            <span>CLOSE</span>
            <DotClose size={13} />
          </button>
        </div>
        <ShareableProfileCard />
      </div>
    </div>
  )
}
