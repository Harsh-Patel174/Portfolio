import { PROFILE } from '../data/portfolioData'
import { DotChevronRight } from './DotIcons'

interface CredentialsSplitProps {
  onOpenResume: () => void
}

const CERT_PROGRESS = [
  {
    code: '01',
    shortLabel: 'AWS MACHINE LEARNING',
    tierShort: 'GOLD CERTIFICATE',
    displayScore: '97%',
    percent: 97,
    accentDot: 'bg-[#d71921]',
  },
  {
    code: '02',
    shortLabel: 'NPTEL · LLMS',
    tierShort: 'ELITE CERTIFICATION',
    displayScore: '73%',
    percent: 73,
    accentDot: 'bg-[#0a0a0a]',
  },
  {
    code: '03',
    shortLabel: 'HOLLA · LATEX',
    tierShort: 'SCIENTIFIC WRITING',
    displayScore: '50/50',
    percent: 100,
    accentDot: 'bg-[#d71921]',
  },
]

export function CredentialsSplit({ onOpenResume }: CredentialsSplitProps) {
  return (
    <section
      id="credentials"
      className="relative mt-20 w-full overflow-hidden bg-[#f8f8f9] py-14 text-[#0a0a0a] md:mt-28 md:py-20"
      style={{
        backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        {/* Top Eyebrow Strip */}
        <div
          data-gsap="reveal"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#0a0a0a] uppercase">
              CREDENTIALS
            </span>
          </span>

          <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-400 uppercase">
            2026 – 2027 // VERIFIED RECORDS
          </span>
        </div>

        {/* 12-Column Asymmetric Content Split */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Record Card + Full-Width CTA (4 cols) */}
          <div data-gsap="reveal" className="md:col-span-4">
            <div className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_10px_28px_rgba(0,0,0,0.04)] sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.08em] text-neutral-500 uppercase">
                  ACADEMIC &amp; CLOUD RECORD
                </span>
                <span className="size-2 rounded-full bg-[#d71921]" aria-hidden="true" />
              </div>

              <div className="mt-5 space-y-2.5">
                {CERT_PROGRESS.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#ececef] px-4 py-3"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(10, 10, 10, 0.06) 1px, transparent 1px)',
                      backgroundSize: '12px 12px',
                    }}
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.07em] text-neutral-500 uppercase">
                        {item.shortLabel}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.05em] text-[#0a0a0a] uppercase">
                        {item.tierShort}
                      </p>
                    </div>
                    <span className="font-editorial text-[1.75rem] leading-none font-normal text-[#0a0a0a]">
                      {item.displayScore}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-dashed border-black/10 pt-5">
                <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-400 uppercase">
                  DEGREE TRACK
                </p>
                <p className="mt-1.5 font-sans text-[14px] leading-relaxed font-normal text-[#0a0a0a]">
                  BCA (Honours) · Parul University · Class of 2027
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="mt-4 flex h-12 w-full items-center justify-between rounded-xl bg-[#0a0a0a] px-5 text-white transition-opacity hover:opacity-85"
            >
              <span className="font-mono text-xs font-medium tracking-[0.06em] uppercase">
                READ FULL RESUME SPEC
              </span>
              <DotChevronRight size={16} />
            </button>
          </div>

          {/* Right Editorial Statement + Certification Progress Cards + Education Row (8 cols) */}
          <div className="md:col-span-8">
            <div data-gsap="reveal">
              <h2 className="font-editorial text-4xl leading-[1.06] font-normal text-[#0a0a0a] sm:text-[2.65rem] lg:text-[3.05rem]">
                Gold certified in <span className="italic">AWS Machine Learning</span> (97%), Elite
                in <span className="italic">LLMs</span> (73%), and 50/50 in{' '}
                <span className="italic">LaTeX Writing</span>.
              </h2>
            </div>

            <div
              data-gsap="stagger-group"
              className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {PROFILE.certifications.map((cert, idx) => {
                const meta = CERT_PROGRESS[idx] ?? CERT_PROGRESS[0]
                return (
                  <div
                    key={cert.title}
                    data-gsap-item="true"
                    className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.03)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[10px] tracking-[0.07em] text-neutral-500 uppercase">
                          {meta.code} / {cert.issuer} · {cert.year}
                        </p>
                        <span
                          className={`size-2 shrink-0 rounded-full ${meta.accentDot}`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-3 font-editorial text-[1.4rem] leading-[1.15] font-normal text-[#0a0a0a]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-6">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                        <div
                          className="h-full rounded-full bg-[#0a0a0a]"
                          style={{ width: `${meta.percent}%` }}
                        />
                      </div>
                      <p className="mt-2.5 font-mono text-[10px] tracking-[0.06em] text-neutral-600 uppercase">
                        {cert.tier} — {cert.score}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Education Record Card */}
            <div
              data-gsap="reveal"
              className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.03)] sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.08em] text-neutral-500 uppercase">
                  04 / EDUCATION
                </p>
                <h3 className="mt-1.5 font-editorial text-[1.45rem] leading-tight font-normal text-[#0a0a0a] sm:text-[1.6rem]">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 font-sans text-sm text-neutral-600">
                  {PROFILE.education.institution}
                </p>
              </div>

              <div
                className="shrink-0 rounded-xl border border-black/[0.06] bg-[#ececef] px-4 py-3 sm:text-right"
                style={{
                  backgroundImage: 'radial-gradient(rgba(10, 10, 10, 0.06) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              >
                <p className="font-mono text-[10px] tracking-[0.07em] text-neutral-500 uppercase">
                  {PROFILE.education.graduation}
                </p>
                <p className="mt-1 font-mono text-sm font-medium tracking-[0.04em] text-[#0a0a0a] uppercase">
                  CGPA {PROFILE.education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
