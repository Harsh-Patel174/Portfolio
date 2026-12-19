export interface ProjectGalleryItem {
  label: string
  src: string
  caption: string
}

export interface ProjectItem {
  id: string
  code: string
  title: string
  shortLabel: string
  category: 'FRONTEND & APIS' | 'REALTIME & NODE' | 'UI / MOTION' | 'REACT SYSTEMS'
  tagline: string
  summary: string
  highlights: string[]
  stack: string[]
  repoUrl: string
  liveUrl?: string
  context: string
  year: string
  schematic: 'aquapay' | 'ems' | 'gitcrawler' | 'collab' | 'gtavi' | 'ping'
  gallery?: ProjectGalleryItem[]
}

export interface DisciplineItem {
  id: string
  label: string
  title: string
  subtitle: string
  skills: string[]
  highlight: string
  schematic: 'frontend' | 'uiux' | 'backend'
}

export const PROFILE = {
  brandMark: 'HARSH ( P )',
  heroCode: 'HARSH N PATEL ( 01 )',
  name: 'Harsh N Patel',
  role: 'Full-Stack MERN Developer',
  subRole: 'Full-Stack Developer (MERN)',
  company: 'NixaFin',
  location: 'Vadodara, Gujarat, India',
  phone: '+91 6006059190',
  email: 'harshnpatel.work@gmail.com',
  githubHandle: 'Harsh-Patel174',
  githubUrl: 'https://github.com/Harsh-Patel174',
  linkedinUrl: 'https://www.linkedin.com/in/harsh-patel3/',
  websiteUrl: 'https://harsh-n-patel.onrender.com/',
  portraitUrl: '/images/harsh-portrait.jpg',
  education: {
    degree: 'Bachelor of Computer Applications (BCA) — Honours',
    institution: 'Parul University, Vadodara, Gujarat',
    graduation: 'Expected Graduation: 2027',
    cgpa: '6.98 / 10',
  },
  experience: [
    {
      role: 'Full-Stack Developer Intern',
      company: 'NixaFin, Vadodara',
      period: 'October 2026 – Present',
      eyebrow: 'NIXAFIN · OCT 2026 – PRESENT',
      headline: 'Engineering responsive payment & product workflows at NixaFin.',
      description:
        'BCA Honours student and Full-Stack MERN Developer building scalable end-to-end web applications with MongoDB, Express.js, React, Node.js, TypeScript, Tailwind CSS, Framer Motion, and REST APIs.',
      bullets: [
        'Developing frontend interfaces and contributing to UI/UX design for web applications.',
        'Integrating APIs and handling frontend requests and responses to communicate with backend services.',
        'Building responsive layouts and implementing structured application workflows.',
      ],
    },
  ],
  certifications: [
    {
      issuer: 'NASSCOM FutureSkills Prime',
      title: 'AWS Machine Learning',
      tier: 'Gold Certificate',
      score: '97% score',
      year: '2026',
    },
    {
      issuer: 'NPTEL',
      title: 'Introduction to Large Language Models (LLMs)',
      tier: 'Elite Certification',
      score: '73% overall score',
      year: '2026',
    },
    {
      issuer: 'Holla',
      title: 'Scientific Report Writing & Resume Building using LaTeX',
      tier: 'Course Certificate',
      score: '50/50 score (100%)',
      year: 'Dec 2026',
    },
  ],
}

/**
 * Builds a Gmail web compose URL so clicking an email opens a compose page directly.
 */
export function getComposeEmailUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PROFILE.email,
  })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    title: 'Frontend Architecture',
    subtitle: 'Type-safe component systems and responsive SPA interfaces.',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'WordPress'],
    highlight: 'Core production stack at NixaFin',
    schematic: 'frontend',
  },
  {
    id: 'uiux',
    label: 'UI / MOTION',
    title: 'UI Systems, Tailwind & Motion',
    subtitle: 'Tailwind CSS design tokens, Framer Motion choreography, and tactile layouts.',
    skills: [
      'Tailwind CSS',
      'Framer Motion',
      'GSAP',
      'Material UI',
      'Bootstrap',
      'Responsive Web Design',
      'UI/UX Design',
    ],
    highlight: 'Tailwind CSS & Framer Motion',
    schematic: 'uiux',
  },
  {
    id: 'backend',
    label: 'MERN & APIS',
    title: 'MERN Stack & REST APIs',
    subtitle: 'Full-stack MongoDB, Express.js, React, and Node.js systems with clean API contracts.',
    skills: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'REST APIs',
      'API Integration',
      'Git & GitHub',
    ],
    highlight: 'End-to-end MERN stack data flow',
    schematic: 'backend',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquapay',
    code: 'BUILD ( 01 )',
    title: 'AquaPay',
    shortLabel: 'AQUAPAY',
    category: 'FRONTEND & APIS',
    tagline: 'Fintech Payment & Wallet Dashboard — NixaFin Internship Build',
    summary:
      'Designed and built the frontend interface for AquaPay, a multi-wallet fintech & retailer payment dashboard featuring Main, Settlement, and UPI wallet tracking, Credit Card / Rupay UPI / Payout service flows, and real-time business overview analytics.',
    highlights: [
      'Built modular wallet cards (Main, Settlement, UPI), collection overview panels, and service action tiles (Credit Card, Rupay UPI, Add Money, Payout).',
      'Implemented searchable navigation across Home, Fund, Services, Transaction Reports, and Account Statements.',
      'Integrated RESTful backend APIs with strict TypeScript contracts and responsive Tailwind CSS layouts.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    repoUrl: 'https://github.com/Harsh-Patel174/Aquapay',
    context: 'Internship Project at NixaFin',
    year: '2026',
    schematic: 'aquapay',
  },
  {
    id: 'ems',
    code: 'BUILD ( 02 )',
    title: 'Employee Management System',
    shortLabel: 'EMS SYSTEM',
    category: 'REACT SYSTEMS',
    tagline: 'Role-Based Task & Workforce Workflow App',
    summary:
      'A responsive employee management platform built in React.js enabling admins to assign and oversee tasks while employees track, accept, and update their task lifecycles.',
    highlights: [
      'Separated Admin and Employee views using React Context API for global state.',
      'Persisted workforce records and task statuses seamlessly with LocalStorage.',
      'Structured reusable UI components for task cards, status counters, and assignment forms.',
    ],
    stack: ['React.js', 'JavaScript', 'Context API', 'HTML / CSS'],
    repoUrl: 'https://github.com/Harsh-Patel174/EMS-Employee-Management-System-',
    context: 'React Architecture Project',
    year: '2026',
    schematic: 'ems',
  },
  {
    id: 'gitcrawler',
    code: 'BUILD ( 03 )',
    title: 'GitCrawler',
    shortLabel: 'GITCRAWLER',
    category: 'FRONTEND & APIS',
    tagline: 'Dynamic GitHub Profile & Repository Explorer',
    summary:
      'Lightweight developer utility integrating the GitHub REST API to search user handles in real time and render profile telemetry, follower ratios, and repository metadata.',
    highlights: [
      'Direct asynchronous integration with GitHub public REST endpoints.',
      'Clean error handling for missing profiles and API rate conditions.',
      'Fast vanilla JavaScript DOM rendering paired with structured CSS layout.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub API'],
    repoUrl: 'https://github.com/Harsh-Patel174/GitCrawler',
    liveUrl: 'https://harsh-patel174.github.io/GitCrawler/',
    context: 'API Integration Tool',
    year: '2026',
    schematic: 'gitcrawler',
  },
  {
    id: 'collab',
    code: 'BUILD ( 04 )',
    title: 'Collab',
    shortLabel: 'COLLAB',
    category: 'REACT SYSTEMS',
    tagline: 'Unified Team Workspace — Spaces, Kanban, Design Canvas, Docs & Chats',
    summary:
      'Built an all-in-one collaborative workspace interface featuring multi-team Spaces, custom workflow stages (Backlog to Done / Discovery to Shipped), Kanban boards, Task Lists, Calendar, Design Canvas, Team Docs, Team Chats, and Ctrl+K global search.',
    highlights: [
      'Structured multi-space team organization with customizable workflow pipelines and progress tracking.',
      'Unified multi-view navigation across Spaces, Kanban Board, Task List, Calendar, Design Canvas, Docs, and Team Chats.',
      'Included global command search (Ctrl+K), theme toggle, and quick task creation flows.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Workspace UI'],
    repoUrl: 'https://github.com/Harsh-Patel174/Collab',
    liveUrl: 'https://collab-r03g.onrender.com/',
    context: 'Collaborative Workspace App',
    year: '2026',
    schematic: 'collab',
    gallery: [
      {
        label: 'SPACES',
        src: '/images/collab/01-spaces.png',
        caption: 'Multi-team Spaces overview with custom workflow pipelines and progress bars.',
      },
      {
        label: 'KANBAN BOARD',
        src: '/images/collab/02-kanban.png',
        caption: 'Assignee-filtered Kanban board across Backlog, To Do, In Progress, and Design Review.',
      },
      {
        label: 'TASK LIST',
        src: '/images/collab/03-list.png',
        caption: 'Grouped Task List with inline quick-add rows, priority, due date, and actions.',
      },
      {
        label: 'CALENDAR',
        src: '/images/collab/04-calendar.png',
        caption: 'Monthly sprint and deadline calendar view with quick today navigation.',
      },
      {
        label: 'DESIGN CANVAS',
        src: '/images/collab/05-canvas.png',
        caption: 'Infinite dot-grid Design Canvas with vector tools, media embeds, task embeds, and layers.',
      },
      {
        label: 'TEAM DOCS',
        src: '/images/collab/06-docs.png',
        caption: 'Space Docs workspace featuring document editor and visual Docs Boards.',
      },
      {
        label: 'TEAM CHATS',
        src: '/images/collab/07-chats.png',
        caption: 'Real-time channels and direct messaging with reactions, replies, and search.',
      },
      {
        label: 'TEAM',
        src: '/images/collab/08-team.png',
        caption: 'Workspace Members directory with role-based permissions and email invites.',
      },
    ],
  },
  {
    id: 'gtavi-landing',
    code: 'BUILD ( 05 )',
    title: 'GTA VI Animated Landing',
    shortLabel: 'GTA VI UI',
    category: 'UI / MOTION',
    tagline: 'Motion-Choreographed Interactive Showcase in React & GSAP',
    summary:
      'A kinetic web experience inspired by GTA VI, combining layered editorial typography, responsive Tailwind grids, and GSAP timeline choreography.',
    highlights: [
      'Choreographed multi-stage entrance and scroll transitions using GSAP.',
      'Balanced heavy visual composition with responsive mobile breakpoints.',
      'Focused on frame pacing, visual hierarchy, and interactive polish.',
    ],
    stack: ['React', 'Tailwind CSS', 'GSAP', 'JavaScript'],
    repoUrl: 'https://github.com/Harsh-Patel174/GTAVI-landing-page',
    liveUrl: 'https://harsh-patel174.github.io/GTAVI-landing-page/',
    context: 'Motion & Interaction Study',
    year: '2026',
    schematic: 'gtavi',
    gallery: [
      {
        label: 'HERO',
        src: '/images/gtavi-preview.jpg',
        caption: 'Full-bleed Miami-inspired hero composition with GSAP entrance choreography.',
      },
      {
        label: 'FEATURE SPLIT',
        src: '/images/gtavi-section2.jpg',
        caption: 'Layered character illustration over tilted UI cards with high-contrast CTA.',
      },
    ],
  },
  {
    id: 'ping',
    code: 'BUILD ( 06 )',
    title: 'Ping Chat',
    shortLabel: 'PING CHAT',
    category: 'REALTIME & NODE',
    tagline: 'Minimalist Anonymous Room-Based Chat Web Application',
    summary:
      'Instant ephemeral messaging interface built for frictionless anonymous communication without account registration—featuring quick username onboarding, room-code joining/creation, member presence, and dark/light modes.',
    highlights: [
      'Frictionless username onboarding and instant room creation or room-code joining without sign-up.',
      'Clean chat interface with active room member list, theme toggle, message timer options, and attachments.',
      'Built with modular JavaScript event handling and low-noise responsive UI.',
    ],
    stack: ['JavaScript', 'Node.js', 'HTML / CSS'],
    repoUrl: 'https://github.com/Harsh-Patel174/Ping',
    liveUrl: 'https://ping-chat-louq.onrender.com/',
    context: 'Communication Utility',
    year: '2026',
    schematic: 'ping',
    gallery: [
      {
        label: 'ONBOARDING',
        src: '/images/ping-chat/01-onboarding.png',
        caption: 'Account-free username onboarding screen for instant anonymous chat.',
      },
      {
        label: 'ROOM SETUP',
        src: '/images/ping-chat/02-room.png',
        caption: 'Join an existing private room via code or create a new room in one click.',
      },
      {
        label: 'CHAT ROOM',
        src: '/images/ping-chat/03-chat.png',
        caption: 'Live room view with member dropdown, Dark/Light toggle, timer selector, and media input.',
      },
    ],
  },
]
