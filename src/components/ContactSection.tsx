import { useState } from 'react'
import { getComposeEmailUrl, PROFILE } from '../data/portfolioData'
import { DotChevronRight } from './DotIcons'

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [includeResume, setIncludeResume] = useState(true)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [copied, setCopied] = useState(false)

  const trimmedName = name.trim()
  const trimmedEmail = email.trim()
  const trimmedMessage = message.trim()
  const canSubmit =
    !sending && trimmedName.length > 0 && trimmedEmail.includes('@') && trimmedMessage.length > 0

  const composeHref = getComposeEmailUrl(
    `Portfolio Inquiry from ${trimmedName || 'Visitor'}${includeResume ? ' (Resume Request)' : ''}`,
    `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}\n\nSent via Harsh Patel Portfolio`,
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setSending(true)
    setStatus(null)

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: `Portfolio Inquiry from ${trimmedName}${includeResume ? ' (Resume Request)' : ''}`,
          resume_requested: includeResume ? 'Yes — requested latest PDF resume' : 'No',
          message: trimmedMessage,
          _template: 'table',
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean
        message?: string
      } | null

      const ok = response.ok && (data?.success === true || data?.success === 'true')
      if (!ok) {
        const msg = data?.message || ''
        if (msg.toLowerCase().includes('activation')) {
          setStatus({
            type: 'success',
            text: `ACTIVATION EMAIL SENT TO ${PROFILE.email.toUpperCase()} — CHECK INBOX ONCE TO ACTIVATE DELIVERY.`,
          })
          return
        }
        throw new Error(msg || `HTTP ${response.status}`)
      }

      setStatus({
        type: 'success',
        text: `MESSAGE SENT TO ${PROFILE.email.toUpperCase()}`,
      })
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus({
        type: 'error',
        text: 'COULD NOT REACH MAIL RELAY RIGHT NOW — USE DIRECT EMAIL BELOW.',
      })
    } finally {
      setSending(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <section id="contact" className="mt-24 px-2 md:mt-36">
      <div
        data-gsap="stage"
        className="w-full rounded-lg bg-[#0a0a0a] px-4 py-20 text-white lg:py-32"
      >
        <div className="mx-auto max-w-[440px] text-center">
          <p className="font-ndot text-xs tracking-wider text-neutral-400">
            DIRECT CHANNEL // VADODARA, IN
          </p>
          <h2 className="mt-2 font-editorial text-4xl font-normal text-white md:text-5xl">
            Start a conversation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            Available for full-stack MERN development, backend &amp; REST API architecture, and product engineering roles.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-3 text-left">
            <input
              type="text"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              className="h-12 w-full rounded bg-white/[0.1] px-4 font-mono text-xs tracking-[0.02em] normal-case text-white placeholder:text-neutral-400 transition-colors focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
            />
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="h-12 w-full rounded bg-white/[0.1] px-4 font-mono text-xs tracking-[0.02em] normal-case text-white placeholder:text-neutral-400 transition-colors focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
            />
            <textarea
              rows={3}
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Role, project, or brief"
              aria-label="Message"
              className="w-full resize-none rounded bg-white/[0.1] p-4 font-mono text-xs tracking-[0.02em] normal-case text-white placeholder:text-neutral-400 transition-colors focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
            />

            <label className="flex cursor-pointer items-center gap-3 py-1">
              <input
                type="checkbox"
                checked={includeResume}
                onChange={(e) => setIncludeResume(e.target.checked)}
                className="peer sr-only"
              />
              <span
                className={`flex size-4 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                  includeResume
                    ? 'border-[#f4f4f5] bg-[#f4f4f5] text-[#0a0a0a]'
                    : 'border-white/30 bg-transparent'
                }`}
              >
                {includeResume && <span className="size-1.5 rounded-full bg-[#0a0a0a]" />}
              </span>
              <span className="font-tech text-[11px] text-neutral-300">
                REQUEST LATEST PDF RESUME &amp; AVAILABILITY
              </span>
            </label>

            <button
              type="submit"
              disabled={!canSubmit}
              className={`mt-2 flex h-12 w-full items-center justify-center gap-2 rounded bg-[#f4f4f5] px-4 font-tech text-xs text-[#0a0a0a] transition-opacity ${
                canSubmit ? 'opacity-100 hover:opacity-90' : 'cursor-not-allowed opacity-60'
              }`}
            >
              <span>{sending ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}</span>
              <DotChevronRight size={16} />
            </button>
          </form>

          {status && (
            <div className="mt-4 space-y-2">
              <p
                role="status"
                className={`font-tech text-[11px] ${
                  status.type === 'success' ? 'text-emerald-400' : 'text-[#d71921]'
                }`}
              >
                {status.text}
              </p>
              {status.type === 'error' && (
                <a
                  href={composeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-tech text-[11px] text-white underline underline-offset-4 hover:opacity-80"
                >
                  OPEN COMPOSE EMAIL PAGE INSTEAD ↗
                </a>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-5 font-tech text-[11px] text-neutral-400">
            <a
              href={getComposeEmailUrl()}
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {PROFILE.email.toUpperCase()}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded border border-white/15 px-2 py-0.5 text-[10px] text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
            >
              {copied ? 'COPIED' : 'COPY'}
            </button>
            <span>·</span>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="hover:text-white"
            >
              {PROFILE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
