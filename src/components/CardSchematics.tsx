import type { DisciplineItem, ProjectItem } from '../data/portfolioData'

/**
 * Industrial hardware-inspired UI schematic renders for Discipline & Project cards.
 * Keeps Nothing's studio-render-on-cool-grey-well aesthetic without external stock clutter.
 */
export function DisciplineSchematic({ type }: { type: DisciplineItem['schematic'] }) {
  switch (type) {
    case 'frontend':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-3">
          <div className="w-full max-w-[196px] rounded-xl border border-black/[0.06] bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-transform duration-300 group-hover:scale-[1.02]">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-mono text-[9px] text-neutral-400">TSX / 19</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex h-6 items-center justify-between rounded bg-[#0a0a0a] px-2">
                <span className="font-ndot text-[9px] text-white">&lt;APP /&gt;</span>
                <span className="size-1.5 rounded-full bg-[#d71921]" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-7 rounded bg-neutral-100 p-1.5">
                  <div className="h-1.5 w-8 rounded-full bg-neutral-300" />
                  <div className="mt-1 h-1.5 w-5 rounded-full bg-neutral-800" />
                </div>
                <div className="h-7 rounded bg-neutral-100 p-1.5">
                  <div className="h-1.5 w-6 rounded-full bg-neutral-300" />
                  <div className="mt-1 h-1.5 w-9 rounded-full bg-neutral-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case 'uiux':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-3">
          <div className="relative w-full max-w-[196px] transition-transform duration-300 group-hover:scale-[1.02]">
            <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-black/[0.06] bg-white p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-7 rounded ${
                    idx === 1
                      ? 'bg-[#d71921]'
                      : idx === 5
                        ? 'bg-[#0a0a0a]'
                        : idx === 6
                          ? 'bg-neutral-300'
                          : 'bg-neutral-100'
                  }`}
                />
              ))}
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[9px] text-neutral-500">
              <span>12-COL</span>
              <span>8PX BASE</span>
            </div>
          </div>
        </div>
      )

    case 'backend':
      return (
        <div className="relative flex h-full w-full items-center justify-center p-3">
          <div className="flex w-full max-w-[196px] flex-col gap-1.5 transition-transform duration-300 group-hover:scale-[1.02]">
            <div className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-3 py-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.03)]">
              <span className="font-mono text-[9px] text-neutral-900">GET /API/V1</span>
              <span className="font-mono text-[9px] text-emerald-600">200 OK</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-0.5">
              <span className="size-1.5 rounded-full bg-neutral-400" />
              <span className="h-px flex-1 bg-neutral-300" />
              <span className="size-2 rounded-full bg-[#d71921]" />
              <span className="h-px flex-1 bg-neutral-300" />
              <span className="size-1.5 rounded-full bg-neutral-400" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#0a0a0a] px-3 py-1.5 text-white">
              <span className="font-ndot text-[9px]">MERN // API</span>
              <span className="size-1.5 rounded-full bg-[#d71921] animate-pulse-dot" />
            </div>
          </div>
        </div>
      )
  }
}

export function ProjectSchematic({
  type,
  compact = false,
}: {
  type: ProjectItem['schematic']
  compact?: boolean
}) {
  if (compact) {
    switch (type) {
      case 'aquapay':
        return (
          <div className="flex h-full w-full items-center justify-center p-2.5">
            <div className="relative h-full w-full overflow-hidden rounded-lg border border-black/10 bg-white transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/aquapay-preview.png"
                alt="AquaPay dashboard preview"
                className="h-full w-full object-cover object-left-top"
              />
            </div>
          </div>
        )
      case 'ems':
        return (
          <div className="flex h-full w-full items-center justify-center p-3">
            <div className="flex h-full w-full flex-col justify-between rounded-lg bg-white p-3 text-[#0a0a0a] transition-transform duration-300 group-hover:scale-[1.03]">
              <div className="flex items-center justify-between">
                <span className="font-ndot text-[10px]">02</span>
                <span className="size-2 rounded-sm bg-[#d71921]" />
              </div>
              <div className="grid grid-cols-3 gap-1">
                <div className="h-6 rounded bg-neutral-100" />
                <div className="h-6 rounded bg-[#0a0a0a]" />
                <div className="h-6 rounded bg-neutral-100" />
              </div>
              <span className="font-tech text-[8px] text-neutral-500">CONTEXT API</span>
            </div>
          </div>
        )
      case 'gitcrawler':
        return (
          <div className="flex h-full w-full items-center justify-center p-2.5">
            <div className="relative h-full w-full overflow-hidden rounded-lg border border-black/10 bg-white transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/gitcrawler-preview.png"
                alt="GitCrawler GitHub profile explorer preview"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        )
      default:
        return (
          <div className="flex h-full w-full items-center justify-center p-3">
            <div className="flex h-full w-full flex-col justify-between rounded-lg bg-white p-3 text-[#0a0a0a] transition-transform duration-300 group-hover:scale-[1.03]">
              <div className="flex items-center justify-between">
                <span className="font-ndot text-[10px]">03</span>
                <span className="size-1.5 rounded-full bg-[#0a0a0a]" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#0a0a0a]" />
                <span className="h-px flex-1 bg-neutral-300" />
                <span className="size-2 rounded-full bg-[#d71921]" />
              </div>
              <span className="font-tech text-[8px] text-neutral-500">GITHUB REST</span>
            </div>
          </div>
        )
    }
  }

  switch (type) {
    case 'aquapay':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex w-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-in-out group-hover:scale-[1.015]">
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#fafafa] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-tech text-[9px] text-neutral-500">
                AQUAPAY // NIXAFIN DASHBOARD
              </span>
              <span className="size-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="overflow-hidden bg-white">
              <img
                src="/images/aquapay-preview.png"
                alt="AquaPay multi-wallet fintech dashboard UI"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )

    case 'ems':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex h-full w-full flex-col justify-between rounded-lg border border-black/10 bg-white p-4 transition-transform duration-500 ease-in-out group-hover:scale-[1.015] md:p-5">
            <div className="flex items-center justify-between">
              <span className="font-ndot text-xs text-neutral-900">EMS // CONTEXT</span>
              <span className="size-2.5 rounded-sm bg-[#d71921]" />
            </div>
            <div className="my-auto grid grid-cols-3 gap-2.5 py-3 text-center">
              <div className="rounded-md bg-neutral-100 px-2 py-3.5">
                <div className="font-editorial text-2xl text-neutral-900">12</div>
                <div className="mt-0.5 font-tech text-[9px] text-neutral-500">ACTIVE</div>
              </div>
              <div className="rounded-md bg-neutral-900 px-2 py-3.5 text-white">
                <div className="font-editorial text-2xl">04</div>
                <div className="mt-0.5 font-tech text-[9px] text-neutral-400">NEW</div>
              </div>
              <div className="rounded-md bg-neutral-100 px-2 py-3.5">
                <div className="font-editorial text-2xl text-neutral-900">28</div>
                <div className="mt-0.5 font-tech text-[9px] text-neutral-500">DONE</div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded bg-neutral-100 px-3 py-2 font-tech text-[10px] text-neutral-700">
              <span>ADMIN → EMPLOYEE</span>
              <span>LOCALSTORAGE</span>
            </div>
          </div>
        </div>
      )

    case 'gitcrawler':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-in-out group-hover:scale-[1.015]">
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#fafafa] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-tech text-[9px] text-neutral-500">
                GITCRAWLER // GITHUB REST EXPLORER
              </span>
              <span className="size-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white">
              <img
                src="/images/gitcrawler-preview.png"
                alt="GitCrawler live web app showing Harsh-Patel174 GitHub profile and repositories"
                className="block h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      )

    case 'collab':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-in-out group-hover:scale-[1.015]">
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#fafafa] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-tech text-[9px] text-neutral-500">
                COLLAB // WORKSPACE SUITE
              </span>
              <span className="size-1.5 rounded-full bg-[#ffeb00]" />
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#141414]">
              <img
                src="/images/collab-preview.png"
                alt="Collab collaborative workspace dashboard with Spaces, Kanban, Design Canvas, and Team Chats"
                className="block h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )

    case 'gtavi':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-in-out group-hover:scale-[1.015]">
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#fafafa] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-tech text-[9px] text-neutral-500">
                GTA VI // GSAP MOTION UI
              </span>
              <span className="size-1.5 rounded-full bg-[#ffeb00]" />
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0a0a]">
              <img
                src="/images/gtavi-preview.jpg"
                alt="GTA VI inspired animated landing page built with React, Tailwind CSS, and GSAP"
                className="block h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )

    case 'ping':
      return (
        <div className="flex h-full w-full items-center justify-center p-2 md:p-3">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-in-out group-hover:scale-[1.015]">
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#fafafa] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#d71921]" />
                <span className="size-2 rounded-full bg-neutral-300" />
                <span className="size-2 rounded-full bg-neutral-300" />
              </div>
              <span className="font-tech text-[9px] text-neutral-500">
                PING CHAT // ANONYMOUS ROOMS
              </span>
              <span className="size-1.5 rounded-full bg-[#ffeb00]" />
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#f4f6f9]">
              <img
                src="/images/ping-chat/01-onboarding.png"
                alt="Ping Chat minimalist anonymous room-based chat UI"
                className="block h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )
  }
}
