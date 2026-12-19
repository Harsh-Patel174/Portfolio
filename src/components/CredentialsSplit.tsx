import { PROFILE } from '../data/portfolioData'
import { DotChevronRight } from './DotIcons'

interface CredentialsSplitProps {
  onOpenResume: () => void
}

export function CredentialsSplit({ onOpenResume }: CredentialsSplitProps) {
  return (
    <section id="credentials" className="mt-16 px-2 md:mt-20">
      <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
        {/* Left Eyebrow */}
        <div
          data-gsap="reveal"
          className="col-span-6 px-2 md:col-span-4 md:col-start-2 md:px-0"
        >
          <p className="font-ndot text-sm tracking-wider text-neutral-700 md:text-base">
            CREDENTIALS ( 2026 – 2027 )
          </p>
        </div>

        {/* Right Editorial Content */}
        <div
          data-gsap="reveal"
          className="col-span-6 mt-3 px-2 md:col-span-6 md:col-start-6 md:mt-0 md:px-0"
        >
          <h2 className="font-editorial text-3xl leading-[1.12] font-normal text-[#0a0a0a] md:text-[2.65rem]">
            Gold certified in AWS Machine Learning (97%) and Elite in Large Language Models (73%).
          </h2>

          <div data-gsap="stagger-group" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title}
                data-gsap-item="true"
                className="rounded-lg bg-white p-4"
              >
                <p className="font-tech text-[10px] text-neutral-500">
                  {cert.issuer} · {cert.year}
                </p>
                <p className="mt-1 font-editorial text-xl text-[#0a0a0a]">{cert.title}</p>
                <p className="mt-2 font-tech text-[11px] text-[#0a0a0a]">
                  {cert.tier} — {cert.score}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg bg-white p-4">
            <p className="font-tech text-[10px] text-neutral-500">EDUCATION</p>
            <div className="mt-1 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="font-editorial text-xl text-[#0a0a0a]">
                  {PROFILE.education.degree}
                </p>
                <p className="text-sm text-neutral-600">{PROFILE.education.institution}</p>
              </div>
              <div className="font-tech text-[11px] text-neutral-700 sm:text-right">
                <p>{PROFILE.education.graduation}</p>
                <p>CGPA {PROFILE.education.cgpa}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="mt-7 inline-flex h-10 items-center gap-2.5 rounded bg-[#0a0a0a] px-4 py-3 font-tech text-xs text-white transition-opacity hover:opacity-85"
          >
            <span>READ FULL RESUME SPEC</span>
            <DotChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
