import type { ReactNode } from 'react'

export interface SkillKeySpec {
  id: string
  name: string
  shortLabel: string
  category: 'FRONTEND' | 'UI & MOTION' | 'MERN & APIS' | 'TOOLS & CERTS'
  description: string
  appliedIn: string[]
  topBg: string
  faceHex: string
  faceAccentHex: string
  skirtColor: string
  inkColor: string
  renderIcon: () => ReactNode
  drawTexture: (ctx: CanvasRenderingContext2D, size: number) => void
}

function drawTextIcon(
  ctx: CanvasRenderingContext2D,
  size: number,
  text: string,
  font: string,
  offsetY = 0,
) {
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, size / 2, size / 2 + offsetY)
}

function drawSvgPath(
  ctx: CanvasRenderingContext2D,
  size: number,
  pathData: string,
  scaleFactor = 1,
) {
  const s = (size / 24) * scaleFactor
  const offset = (size - 24 * s) / 2
  ctx.save()
  ctx.translate(offset, offset)
  ctx.scale(s, s)
  const p = new Path2D(pathData)
  ctx.fill(p)
  ctx.restore()
}

export const SKILL_KEYS: SkillKeySpec[] = [
  // Row 1 — Frontend Core
  {
    id: 'js',
    name: 'JavaScript',
    shortLabel: 'JS',
    category: 'FRONTEND',
    description:
      'Modern ES6+ JavaScript powering asynchronous API flows, interactive DOM logic, and full-stack TypeScript foundations.',
    appliedIn: ['AquaPay', 'Collab', 'Ping Chat'],
    topBg: 'linear-gradient(145deg, #fbbf24 0%, #f59e0b 100%)',
    faceHex: '#f59e0b',
    faceAccentHex: '#fbbf24',
    skirtColor: '#b45309',
    inkColor: '#111113',
    renderIcon: () => (
      <span className="font-sans text-[17px] leading-none font-black tracking-tight">JS</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'JS', `900 ${size * 0.44}px Inter, system-ui, sans-serif`, 6)
    },
  },
  {
    id: 'ts',
    name: 'TypeScript',
    shortLabel: 'TS',
    category: 'FRONTEND',
    description:
      'Strongly typed JavaScript used for strict component contracts, API response schemas, and refactor-safe UI architectures.',
    appliedIn: ['AquaPay', 'NixaFin', 'Portfolio'],
    topBg: 'linear-gradient(145deg, #38bdf8 0%, #0284c7 100%)',
    faceHex: '#0284c7',
    faceAccentHex: '#38bdf8',
    skirtColor: '#075985',
    inkColor: '#ffffff',
    renderIcon: () => (
      <span className="font-sans text-[17px] leading-none font-black tracking-tight">TS</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'TS', `900 ${size * 0.44}px Inter, system-ui, sans-serif`, 6)
    },
  },
  {
    id: 'html5',
    name: 'HTML5',
    shortLabel: 'HTML5',
    category: 'FRONTEND',
    description:
      'Semantic document structure, accessible landmark markup, and clean form/dialog primitives across web apps.',
    appliedIn: ['Collab', 'Ping Chat', 'Portfolio'],
    topBg: 'linear-gradient(145deg, #f97316 0%, #dc2626 100%)',
    faceHex: '#e34f26',
    faceAccentHex: '#f97316',
    skirtColor: '#9a3412',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.3 4.2.3 3.4h6.7l-.2 2.4-2.1.6-2.1-.6-.1-1.3H7.7l.2 3.1 4.1 1.2 4.1-1.2.6-6.2H9.6l-.2-1.8h7.5l.2-2.2H7.3z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.3 4.2.3 3.4h6.7l-.2 2.4-2.1.6-2.1-.6-.1-1.3H7.7l.2 3.1 4.1 1.2 4.1-1.2.6-6.2H9.6l-.2-1.8h7.5l.2-2.2H7.3z',
        0.58,
      )
    },
  },
  {
    id: 'css3',
    name: 'CSS3',
    shortLabel: 'CSS3',
    category: 'FRONTEND',
    description:
      'Modern Grid, Flexbox, custom properties, 3D transforms, backdrop filters, and responsive print stylesheets.',
    appliedIn: ['Portfolio', 'GTA VI UI', 'Collab'],
    topBg: 'linear-gradient(145deg, #6366f1 0%, #3730a3 100%)',
    faceHex: '#4338ca',
    faceAccentHex: '#6366f1',
    skirtColor: '#1e1b4b',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.4 4.1.2 2.1h6.8l-.2 1.7H9.1l.2 2h4.7l-.3 2.5-1.7.5-1.7-.5-.1-1.2H8l.2 2.9 3.8 1.1 3.8-1.1.7-7.8H7.4z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.4 4.1.2 2.1h6.8l-.2 1.7H9.1l.2 2h4.7l-.3 2.5-1.7.5-1.7-.5-.1-1.2H8l.2 2.9 3.8 1.1 3.8-1.1.7-7.8H7.4z',
        0.58,
      )
    },
  },
  {
    id: 'react',
    name: 'React.js',
    shortLabel: 'REACT',
    category: 'FRONTEND',
    description:
      'A component-driven library for building composable user interfaces, shared state workflows, and fast client applications.',
    appliedIn: ['AquaPay', 'Collab', 'GTA VI UI'],
    topBg: 'linear-gradient(145deg, #22d3ee 0%, #0891b2 100%)',
    faceHex: '#06b6d4',
    faceAccentHex: '#22d3ee',
    skirtColor: '#155e75',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      const c = size / 2
      ctx.save()
      ctx.translate(c, c)
      ctx.beginPath()
      ctx.arc(0, 0, size * 0.055, 0, Math.PI * 2)
      ctx.fill()
      ctx.lineWidth = size * 0.036
      for (let a = 0; a < 3; a++) {
        ctx.save()
        ctx.rotate((a * Math.PI) / 3)
        ctx.beginPath()
        ctx.ellipse(0, 0, size * 0.24, size * 0.095, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }
      ctx.restore()
    },
  },

  // Row 2 — UI Systems & Motion
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    shortLabel: 'TAILWIND',
    category: 'UI & MOTION',
    description:
      'A utility-first CSS framework for rapidly building custom, consistent design systems and responsive UI layouts.',
    appliedIn: ['AquaPay', 'Collab', 'GTA VI UI'],
    topBg: 'linear-gradient(145deg, #1f2937 0%, #111827 100%)',
    faceHex: '#181c24',
    faceAccentHex: '#242b38',
    skirtColor: '#090b10',
    inkColor: '#38bdf8',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z',
        0.58,
      )
    },
  },
  {
    id: 'framer',
    name: 'Framer Motion',
    shortLabel: 'FRAMER',
    category: 'UI & MOTION',
    description:
      'Production-ready spring physics, layout transitions, and gesture choreography for fluid React micro-interactions.',
    appliedIn: ['NixaFin', 'Portfolio'],
    topBg: 'linear-gradient(145deg, #8b5cf6 0%, #6d28d9 100%)',
    faceHex: '#7c3aed',
    faceAccentHex: '#8b5cf6',
    skirtColor: '#4c1d95',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M5 3h14v6h-7L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(ctx, size, 'M5 3h14v6h-7L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z', 0.54)
    },
  },
  {
    id: 'gsap',
    name: 'GSAP',
    shortLabel: 'GSAP',
    category: 'UI & MOTION',
    description:
      'High-precision timeline and ScrollTrigger animation engine powering smooth 60fps scroll choreography.',
    appliedIn: ['GTA VI UI', 'Portfolio'],
    topBg: 'linear-gradient(145deg, #22c55e 0%, #15803d 100%)',
    faceHex: '#16a34a',
    faceAccentHex: '#22c55e',
    skirtColor: '#14532d',
    inkColor: '#ffffff',
    renderIcon: () => (
      <span className="font-mono text-[11px] leading-none font-bold tracking-tight">GSAP</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(
        ctx,
        size,
        'GSAP',
        `800 ${size * 0.24}px "JetBrains Mono", monospace`,
        4,
      )
    },
  },
  {
    id: 'mui',
    name: 'Material UI',
    shortLabel: 'MUI',
    category: 'UI & MOTION',
    description:
      'Comprehensive React component library for enterprise tables, structured dialogs, and consistent form controls.',
    appliedIn: ['NixaFin', 'Dashboards'],
    topBg: 'linear-gradient(145deg, #0ea5e9 0%, #0369a1 100%)',
    faceHex: '#0284c7',
    faceAccentHex: '#0ea5e9',
    skirtColor: '#0c4a6e',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M3 6.5 9.5 10v4.3l-3.5-2V17L3 15.2V6.5zm18 0v8.7l-6.5 3.8-3-1.7 3-1.7 3.5-2V8.2L21 6.5zm-11.5 3.5 6.5-3.5v4.3L12 13v4.8l-2.5-1.4V10z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M3 6.5 9.5 10v4.3l-3.5-2V17L3 15.2V6.5zm18 0v8.7l-6.5 3.8-3-1.7 3-1.7 3.5-2V8.2L21 6.5zm-11.5 3.5 6.5-3.5v4.3L12 13v4.8l-2.5-1.4V10z',
        0.58,
      )
    },
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    shortLabel: 'BOOTSTRAP',
    category: 'UI & MOTION',
    description:
      'Responsive grid and utility toolkit for rapid prototyping, clean form layouts, and cross-browser parity.',
    appliedIn: ['Web Prototypes'],
    topBg: 'linear-gradient(145deg, #9333ea 0%, #6b21a8 100%)',
    faceHex: '#7952b3',
    faceAccentHex: '#9333ea',
    skirtColor: '#3b0764',
    inkColor: '#ffffff',
    renderIcon: () => <span className="font-sans text-[17px] leading-none font-black">B</span>,
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'B', `900 ${size * 0.45}px Inter, system-ui, sans-serif`, 5)
    },
  },

  // Row 3 — MERN & Backend
  {
    id: 'node',
    name: 'Node.js',
    shortLabel: 'NODE.JS',
    category: 'MERN & APIS',
    description:
      'An asynchronous JavaScript runtime built on V8 for running fast, scalable backend servers and API services.',
    appliedIn: ['Ping Chat', 'MERN Apps'],
    topBg: 'linear-gradient(145deg, #1b2620 0%, #111814 100%)',
    faceHex: '#152019',
    faceAccentHex: '#1e2c24',
    skirtColor: '#090e0b',
    inkColor: '#4ade80',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5zm0 2.4L5.6 8.6v6.8L12 19.1l6.4-3.7V8.6L12 4.9z" />
        <text x="12" y="14" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="currentColor">
          JS
        </text>
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5zm0 2.4L5.6 8.6v6.8L12 19.1l6.4-3.7V8.6L12 4.9z',
        0.58,
      )
      drawTextIcon(ctx, size, 'JS', `800 ${size * 0.16}px Inter, sans-serif`, 4)
    },
  },
  {
    id: 'express',
    name: 'Express.js',
    shortLabel: 'EX',
    category: 'MERN & APIS',
    description:
      'A minimal, flexible Node.js web framework for structuring RESTful endpoints, middleware pipelines, and API routing.',
    appliedIn: ['MERN Apps', 'REST APIs'],
    topBg: 'linear-gradient(145deg, #323238 0%, #1f1f24 100%)',
    faceHex: '#27272d',
    faceAccentHex: '#35353d',
    skirtColor: '#121216',
    inkColor: '#ffffff',
    renderIcon: () => (
      <span className="font-sans text-[17px] leading-none font-light tracking-tight">ex</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'ex', `400 ${size * 0.43}px Inter, system-ui, sans-serif`, 2)
    },
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    shortLabel: 'MONGO',
    category: 'MERN & APIS',
    description:
      'A document-oriented NoSQL database designed for flexible JSON-like schemas and full-stack MERN data persistence.',
    appliedIn: ['MERN Apps', 'Collab'],
    topBg: 'linear-gradient(145deg, #163020 0%, #0f1f15 100%)',
    faceHex: '#132a1c',
    faceAccentHex: '#1b3a28',
    skirtColor: '#08130c',
    inkColor: '#22c55e',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M12.4 3c.6 1.7 3.6 4.7 3.6 9.5 0 3.7-2 6.5-3.2 7.5l-.4 1.5h-.8l-.4-1.5c-1.2-1-3.2-3.8-3.2-7.5C8 7.7 11 4.7 11.6 3l.4-.8.4.8z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M12.4 3c.6 1.7 3.6 4.7 3.6 9.5 0 3.7-2 6.5-3.2 7.5l-.4 1.5h-.8l-.4-1.5c-1.2-1-3.2-3.8-3.2-7.5C8 7.7 11 4.7 11.6 3l.4-.8.4.8z',
        0.58,
      )
    },
  },
  {
    id: 'restapi',
    name: 'REST APIs',
    shortLabel: 'API',
    category: 'MERN & APIS',
    description:
      'Structured request/response lifecycles, optimistic UI updates, authentication headers, and resilient error handling.',
    appliedIn: ['AquaPay', 'NixaFin', 'Ping Chat'],
    topBg: 'linear-gradient(145deg, #ffffff 0%, #e4e4e7 100%)',
    faceHex: '#f4f4f5',
    faceAccentHex: '#ffffff',
    skirtColor: '#a1a1aa',
    inkColor: '#0a0a0a',
    renderIcon: () => (
      <span className="font-mono text-[11px] leading-none font-bold tracking-tight">API</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'API', `800 ${size * 0.28}px "JetBrains Mono", monospace`, 4)
    },
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    shortLabel: 'WP',
    category: 'TOOLS & CERTS',
    description:
      'Content management system for building, customizing, and shipping responsive client websites and publishing flows.',
    appliedIn: ['Parul Univ', 'Web Projects'],
    topBg: 'linear-gradient(145deg, #2b8cba 0%, #1d6487 100%)',
    faceHex: '#21759b',
    faceAccentHex: '#2b8cba',
    skirtColor: '#0f3f57',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
        <path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.5 9.5 0 0 0 12 2.5zm-7.8 9.5c0-1.1.2-2.2.7-3.1L8.6 19A7.8 7.8 0 0 1 4.2 12zm7.8 7.8c-.8 0-1.5-.1-2.2-.3l2.3-6.8 2.4 6.5c0 .1.1.1.1.2-.8.3-1.7.4-2.6.4zm1-11.2c.5 0 .9-.1.9-.1.4 0 .4-.6 0-.6 0 0-1.3.1-2.1.1-.8 0-2.1-.1-2.1-.1-.4 0-.5.6 0 .6 0 0 .4.1.8.1l1.2 3.3-1.7 5.1-2.8-8.4c.5 0 .9-.1.9-.1.4 0 .4-.6 0-.6 0 0-1.3.1-2.1.1H5.6A7.8 7.8 0 0 1 12 4.2c2 0 3.9.8 5.2 2.1h-.1c-.8 0-1.4.7-1.4 1.5 0 .7.4 1.3.8 2 .3.6.7 1.3.7 2.4 0 .7-.3 1.6-.7 2.8l-.9 3-2.6-9.4zm4.9 9.2 1.9-5.5c.4-.9.5-1.6.5-2.3 0-.2 0-.5-.1-.7a7.8 7.8 0 0 1-2.3 8.5z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M12 2.5A9.5 9.5 0 1 0 21.5 12 9.5 9.5 0 0 0 12 2.5zm-7.8 9.5c0-1.1.2-2.2.7-3.1L8.6 19A7.8 7.8 0 0 1 4.2 12zm7.8 7.8c-.8 0-1.5-.1-2.2-.3l2.3-6.8 2.4 6.5c0 .1.1.1.1.2-.8.3-1.7.4-2.6.4zm1-11.2c.5 0 .9-.1.9-.1.4 0 .4-.6 0-.6 0 0-1.3.1-2.1.1-.8 0-2.1-.1-2.1-.1-.4 0-.5.6 0 .6 0 0 .4.1.8.1l1.2 3.3-1.7 5.1-2.8-8.4c.5 0 .9-.1.9-.1.4 0 .4-.6 0-.6 0 0-1.3.1-2.1.1H5.6A7.8 7.8 0 0 1 12 4.2c2 0 3.9.8 5.2 2.1h-.1c-.8 0-1.4.7-1.4 1.5 0 .7.4 1.3.8 2 .3.6.7 1.3.7 2.4 0 .7-.3 1.6-.7 2.8l-.9 3-2.6-9.4zm4.9 9.2 1.9-5.5c.4-.9.5-1.6.5-2.3 0-.2 0-.5-.1-.7a7.8 7.8 0 0 1-2.3 8.5z',
        0.58,
      )
    },
  },

  // Row 4 — Tooling & Certifications
  {
    id: 'git',
    name: 'Git',
    shortLabel: 'GIT',
    category: 'TOOLS & CERTS',
    description:
      'Distributed version control for clean feature branching, rebasing, and shipping collaborative production code.',
    appliedIn: ['All Repositories'],
    topBg: 'linear-gradient(145deg, #ef4444 0%, #c2410c 100%)',
    faceHex: '#dc2626',
    faceAccentHex: '#ef4444',
    skirtColor: '#7c2d12',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.5a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.4 5.2l-5.8 5.9a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.5a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.4 5.2l-5.8 5.9a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8z',
        0.54,
      )
    },
  },
  {
    id: 'github',
    name: 'GitHub',
    shortLabel: 'GITHUB',
    category: 'TOOLS & CERTS',
    description:
      'Source hosting, GitHub Pages deploys, and open-source project maintenance across 15 public repositories.',
    appliedIn: ['Harsh-Patel174', 'Pages'],
    topBg: 'linear-gradient(145deg, #27272a 0%, #18181b 100%)',
    faceHex: '#1f1f24',
    faceAccentHex: '#2e2e35',
    skirtColor: '#0c0c0f',
    inkColor: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(
        ctx,
        size,
        'M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.7.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z',
        0.56,
      )
    },
  },
  {
    id: 'vite',
    name: 'Vite',
    shortLabel: 'VITE',
    category: 'TOOLS & CERTS',
    description:
      'Next-generation frontend build tool with instant HMR and optimized TypeScript + Tailwind production bundling.',
    appliedIn: ['AquaPay', 'Collab', 'Portfolio'],
    topBg: 'linear-gradient(145deg, #4338ca 0%, #312e81 100%)',
    faceHex: '#3730a3',
    faceAccentHex: '#4f46e5',
    skirtColor: '#1e1b4b',
    inkColor: '#38bdf8',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M13.5 2.5 5 13h6l-1.5 8.5L19 10.5h-6l.5-8z" />
      </svg>
    ),
    drawTexture: (ctx, size) => {
      drawSvgPath(ctx, size, 'M13.5 2.5 5 13h6l-1.5 8.5L19 10.5h-6l.5-8z', 0.56)
    },
  },
  {
    id: 'aws',
    name: 'AWS Machine Learning',
    shortLabel: 'AWS ML',
    category: 'TOOLS & CERTS',
    description:
      'NASSCOM FutureSkills Prime Gold Certified (97% score) covering cloud ML pipelines, training workflows, and inference.',
    appliedIn: ['Gold Cert 97%'],
    topBg: 'linear-gradient(145deg, #fb923c 0%, #ea580c 100%)',
    faceHex: '#ea580c',
    faceAccentHex: '#fb923c',
    skirtColor: '#9a3412',
    inkColor: '#ffffff',
    renderIcon: () => (
      <span className="font-sans text-[13px] leading-none font-bold tracking-tight">aws</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(ctx, size, 'aws', `800 ${size * 0.3}px Inter, system-ui, sans-serif`, 0)
      ctx.beginPath()
      ctx.lineWidth = size * 0.032
      ctx.lineCap = 'round'
      ctx.moveTo(size * 0.32, size * 0.65)
      ctx.quadraticCurveTo(size * 0.5, size * 0.74, size * 0.68, size * 0.63)
      ctx.stroke()
    },
  },
  {
    id: 'llm',
    name: 'LLMs & LaTeX',
    shortLabel: 'LLM',
    category: 'TOOLS & CERTS',
    description:
      'NPTEL Elite certified in Large Language Models (73%) paired with 50/50 certified LaTeX technical documentation.',
    appliedIn: ['NPTEL 73%', 'Holla 50/50'],
    topBg: 'linear-gradient(145deg, #ef4444 0%, #d71921 100%)',
    faceHex: '#d71921',
    faceAccentHex: '#ef4444',
    skirtColor: '#7f1d1d',
    inkColor: '#ffffff',
    renderIcon: () => (
      <span className="font-mono text-[11px] leading-none font-bold tracking-tight">LLM</span>
    ),
    drawTexture: (ctx, size) => {
      drawTextIcon(
        ctx,
        size,
        'LLM',
        `800 ${size * 0.27}px "JetBrains Mono", monospace`,
        4,
      )
    },
  },
]
