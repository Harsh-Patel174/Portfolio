import { getComposeEmailUrl, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData'

interface FooterProps {
  showGrid: boolean
  onToggleGrid: () => void
  soundEnabled: boolean
  onToggleSound: () => void
  onSelectProject: (project: ProjectItem) => void
  onOpenResume: () => void
  onNavigateSection: (sectionId: string) => void
}

export function Footer({
  showGrid,
  onToggleGrid,
  soundEnabled,
  onToggleSound,
  onSelectProject,
  onOpenResume,
  onNavigateSection,
}: FooterProps) {
  return (
    <footer
      data-gsap="reveal"
      className="relative z-10 mt-16 w-full px-2 pb-4 pt-12 text-[#0a0a0a] md:mt-24 md:pb-6"
    >
      <div className="grid grid-cols-6 gap-6 px-2 md:grid-cols-12 md:gap-2 md:px-0">
        {/* Left Wordmark (4 cols on desktop) */}
        <div className="col-span-6 md:col-span-4 md:pl-6">
          <button
            type="button"
            onClick={() => onNavigateSection('hero')}
            className="font-ndot text-lg tracking-wider text-[#0a0a0a]"
          >
            {PROFILE.brandMark}
          </button>
          <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-neutral-600">
            Full-Stack MERN Developer building end-to-end web applications and scalable APIs.
          </p>
        </div>

        {/* 4 Navigation Columns (cols 5-12) */}
        <div className="col-span-6 grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8 md:pr-6">
          {/* Column 1: PROJECTS */}
          <div>
            <p className="font-tech text-[11px] text-neutral-500">PROJECTS</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-800">
              {PROJECTS.slice(0, 5).map((proj) => (
                <li key={proj.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="text-left transition-opacity hover:opacity-60"
                  >
                    {proj.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: PROFILE */}
          <div>
            <p className="font-tech text-[11px] text-neutral-500">PROFILE</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-800">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('experience')}
                  className="hover:opacity-60"
                >
                  NixaFin Internship
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('skills')}
                  className="hover:opacity-60"
                >
                  Tech Stack
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('credentials')}
                  className="hover:opacity-60"
                >
                  Certifications
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenResume} className="hover:opacity-60">
                  Resume Spec
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: SYSTEM (mirrors Nothing's Store: India / Language: EN controls) */}
          <div>
            <p className="font-tech text-[11px] text-neutral-500">SYSTEM</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-800">
              <li>
                <span className="text-neutral-600">Base: Vadodara, IN</span>
              </li>
              <li>
                <span className="text-neutral-600">Status: Open to Work</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onToggleGrid}
                  className="underline decoration-black/30 underline-offset-4 hover:opacity-65"
                >
                  Dot Grid: {showGrid ? 'On' : 'Off'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-sound-toggle="true"
                  onClick={onToggleSound}
                  className="underline decoration-black/30 underline-offset-4 hover:opacity-65"
                >
                  Sound: {soundEnabled ? 'On' : 'Off'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: CONNECT */}
          <div>
            <p className="font-tech text-[11px] text-neutral-500">CONNECT</p>
            <ul className="mt-3 space-y-2 text-sm text-neutral-800">
              <li>
                <a
                  href={getComposeEmailUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all hover:opacity-60"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="hover:opacity-60"
                >
                  {PROFILE.phone}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-60"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-60"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-60"
                >
                  X (Twitter)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Row: Red Signature Square + Centered Social + Right Meta */}
      <div className="mt-16 grid grid-cols-6 items-center gap-4 border-t border-black/10 px-2 pt-6 md:grid-cols-12 md:px-6">
        <div className="col-span-2 flex items-center gap-3 md:col-span-4">
          <span className="size-2.5 rounded-sm bg-[#d71921]" aria-hidden="true" />
          <span className="font-tech text-[10px] text-neutral-500">HNP // 2026</span>
        </div>

        <div className="col-span-4 flex flex-wrap justify-end gap-4 font-tech text-[10px] text-neutral-700 md:col-span-4 md:justify-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-60"
          >
            GITHUB
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-60"
          >
            LINKEDIN
          </a>
          <a
            href={PROFILE.xUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-60"
          >
            X
          </a>
          <a
            href={getComposeEmailUrl()}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-60"
          >
            EMAIL
          </a>
        </div>

        <div className="col-span-6 flex justify-between font-tech text-[10px] text-neutral-500 md:col-span-4 md:justify-end md:gap-4">
          <span>PARUL UNIVERSITY · BCA 2027</span>
          <span>REACT + TS</span>
        </div>
      </div>

      {/* Full-Width Oversized Bottom Wordmark Signature */}
      <div className="mt-10 w-full overflow-hidden border-t border-black/10 pt-8 md:mt-14 md:pt-10">
        <p className="font-ndot text-center text-[clamp(2.8rem,13vw,16.5rem)] leading-[0.8] tracking-[-0.05em] whitespace-nowrap text-[#0a0a0a] uppercase select-none">
          HARSH N PATEL
        </p>
      </div>
    </footer>
  )
}
