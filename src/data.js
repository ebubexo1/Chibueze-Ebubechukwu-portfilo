import {
  SiJavascript, SiTypescript, SiReact, SiTailwindcss, SiGithub, SiLinkedin,
  SiX, SiInstagram, SiNodedotjs, SiMongodb, SiExpress, SiGit, SiVite,
  SiHtml5, SiCss3, SiNextdotjs, SiSupabase, SiPostgresql, SiSqlite,
  SiRedis, SiDocker, SiVercel, SiFramer, SiFastify,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export const PROFILE = {
  site: 'https://chibueze-ebubechukwu-portfilo.vercel.app',
  name: 'Chibueze Ebubechukwu Peter',
  shortName: 'Ebube Peter',
  firstName: 'Ebube',
  role: 'Full-stack engineer',
  location: 'Lagos, Nigeria',
  timezone: 'Africa/Lagos',
  email: 'ebubepeter919@gmail.com',
  phone: '+234 915 320 8619',
  available: true,
  availability: 'Available for select projects',
  headline: 'I build products that feel inevitable.',
  intro:
    'Full-stack engineer in Lagos, shipping SaaS, fintech and commerce products end-to-end — React in the browser, Node and MongoDB behind it.',
  bio: 'I care about the last 10% — the empty states, the loading skeleton, the moment a payment clears. That is where a product stops feeling like software and starts feeling inevitable.',
  longBio:
    'I started building in 2024 and have been shipping production software ever since: client sites, hackathon prototypes, an open-source social platform and a business SaaS I founded. I like problems where design and engineering are the same conversation — where a clean data model is also a clean interface.',
  philosophy: 'Simplicity is the ultimate sophistication.',
  stats: [
    { value: '2+', label: 'Years shipping' },
    { value: '10+', label: 'Products built' },
    { value: '1', label: 'SaaS founded' },
  ],
  socials: [
    { icon: SiGithub, href: 'https://github.com/ebubexo1', name: 'GitHub', handle: '@ebubexo1' },
    { icon: SiLinkedin, href: 'https://www.linkedin.com/in/chibueze-ebubechukwu-peter-836a9739b/', name: 'LinkedIn', handle: 'Chibueze Ebubechukwu' },
    { icon: SiX, href: 'https://x.com/ebube_pete69438', name: 'X', handle: '@ebube_pete69438' },
    { icon: SiInstagram, href: 'https://www.instagram.com/chibuezeebubepeter/', name: 'Instagram', handle: '@chibuezeebubepeter' },
  ],
};

export const NAV = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack' },
  { label: 'Contact', id: 'contact' },
];

export const PROJECTS = [
  {
    slug: 'flowora',
    title: 'Flowora',
    year: '2026',
    role: 'Founder & lead engineer',
    kind: 'SaaS · Fintech',
    summary: 'Business software for African SMEs — bookings, payments, expenses and reports in one workspace.',
    description:
      'Flowora replaces the notebook, the spreadsheet and the payment link with one place to run a small business. I designed the product and built the stack end-to-end: multi-tenant accounts, an online booking flow, Paystack payments, expense tracking and the reporting layer owners actually read.',
    highlights: [
      'Online bookings and Paystack payments in a single flow',
      'Expense tracking with owner-ready business reports',
      'Multi-tenant architecture built to add new businesses fast',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Paystack'],
    image: '/projects/flowora.webp',
    imagePosition: 'center 30%',
    link: 'https://floworax.com.ng/',
    repo: 'https://github.com/ebubexo1/flowora-backend-only',
    featured: true,
    badge: 'Featured',
  },
  {
    slug: 'primer',
    title: 'Primer',
    year: '2026',
    role: 'Designer & engineer',
    kind: 'EdTech · PWA',
    summary: 'The whole lesson fits on a piece of paper. An offline-first classroom that students reach by scanning a QR code.',
    description:
      'A teacher prints a sheet of QR codes; students scan them and the lesson lives on the device. No accounts, no sign-in, no connection required. Every problem is a self-contained bundle, so scanning order never matters and a lost code only loses its own problems.',
    highlights: [
      '100+ auto-generated problems from a single print',
      'Offline-first PWA with a versioned service worker',
      'Misconception-aware practice that adapts the next lesson',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PWA'],
    image: '/projects/primer.webp',
    imagePosition: 'center top',
    link: 'https://primer-eight-orcin.vercel.app',
    repo: 'https://github.com/ebubexo1/Primer',
    badge: 'Open source',
  },
  {
    slug: 'second-life-naija',
    title: 'Second Life Naija',
    year: '2026',
    role: 'Engineer',
    kind: 'Realtime · 3D',
    summary: 'A persistent 3D social world set on Opebi Street, Lagos — with an economy the client is not allowed to invent.',
    description:
      'A browser-based social world built as a vertical slice of a larger concept: scarce goods, player assembly, an in-world phone and AI inhabitants that keep working while you are away. The PlayCanvas client never owns economic truth — a Fastify server and a shared simulation package do.',
    highlights: [
      'Authoritative Fastify + WebSocket server with a world tick',
      'Renderer-agnostic rules package shared by client and server',
      'SQLite persistence with WAL for a living economy',
    ],
    tags: ['TypeScript', 'PlayCanvas', 'Fastify', 'SQLite'],
    cover: 'second-life',
    imagePosition: 'center',
    live: false,
    link: 'https://github.com/ebubexo1/Second-life-naija',
    repo: 'https://github.com/ebubexo1/Second-life-naija',
    badge: 'In progress',
  },
  {
    slug: 'batch',
    title: 'Batch',
    year: '2026',
    role: 'Full-stack developer',
    kind: 'Commerce',
    summary: 'Group buying for market traders — pool orders on the same goods to unlock bulk pricing instead of buying alone at a markup.',
    description:
      'Small traders buy the same goods every week, alone, at retail. Batch pools those orders: when a pool fills, everyone gets the bulk price. I built the pooling logic, the seller dashboard and the mobile-first buying flow.',
    highlights: [
      'Order pools with live fill progress and countdowns',
      'Bulk-price savings shown before checkout',
      'Mobile-first flow designed for market use',
    ],
    tags: ['React', 'Node.js', 'MongoDB'],
    image: '/projects/batch.webp',
    imagePosition: '18% top',
    link: 'https://batch-three-rosy.vercel.app/',
    badge: 'Live',
  },
  {
    slug: 'afrisocial',
    title: 'Afrisocial',
    year: '2026',
    role: 'Backend contributor',
    kind: 'Open source · Social',
    summary: 'Backend contributor to a social platform built for African creators, entrepreneurs and communities.',
    description:
      'Afrisocial connects creators and communities across the continent. I contributed to the backend — tightening API behaviour, improving data flows and working inside an existing production codebase with other engineers.',
    highlights: [
      'Production API work inside an existing codebase',
      'Data-flow improvements for feeds and profiles',
      'Open-source collaboration across time zones',
    ],
    tags: ['Node.js', 'REST API', 'Open Source'],
    image: '/projects/afrisocial.webp',
    imagePosition: 'left top',
    link: 'https://www.afrisocial.com.ng/',
    badge: 'Open source',
  },
  {
    slug: 'eagle-altura',
    title: 'Eagle Altura',
    year: '2025',
    role: 'Frontend developer',
    kind: 'Real estate',
    summary: 'A property platform for verified land ownership in Nigeria — listings, search and enquiry flows.',
    description:
      'A real-estate brand that needed to feel as solid online as the land it sells. I built the listing experience, advanced filtering and the enquiry journey, with motion used sparingly enough to stay out of the way.',
    highlights: [
      'Advanced property filtering and comparison',
      'Enquiry flow wired to the sales team',
      'Editorial visual language for a premium brand',
    ],
    tags: ['React', 'Tailwind', 'Framer Motion'],
    image: '/projects/eagle-altura.webp',
    imagePosition: 'center top',
    link: 'https://eagle-alutra.vercel.app/',
    badge: 'Live',
  },
  {
    slug: 'gozymasterpiece',
    title: 'Gozy Masterpiece',
    year: '2025',
    role: 'Frontend developer',
    kind: 'E-commerce',
    summary: 'A high-conversion storefront for a luxury accessories brand, with a custom catalogue and checkout flow.',
    description:
      'A storefront for watches, sunglasses and leather goods. The brief was simple: make the product photography do the selling. I built a custom catalogue, cart and checkout experience around it.',
    highlights: [
      'Custom catalogue and product detail pages',
      'Cart and checkout built around the brand',
      'Performance-minded image and page structure',
    ],
    tags: ['React', 'Tailwind', 'Redux'],
    image: '/projects/gozymasterpiece.webp',
    imagePosition: 'center top',
    link: 'https://gozymasterpiece.vercel.app/',
    badge: 'Live',
  },
  {
    slug: 'message-me',
    title: 'Message-Me',
    year: '2025',
    role: 'Frontend developer',
    kind: 'Realtime · Product',
    summary: 'A real-time messaging interface with threads, presence and a compose experience that stays out of the way.',
    description:
      'A messaging product built to make conversation feel instant. I focused on the interface: conversation state, presence, unread counts and a compose flow that never makes you think about the software.',
    highlights: [
      'Realtime threads and presence states',
      'Unread counts and conversation switching',
      'Responsive layout from phone to desktop',
    ],
    tags: ['React', 'Tailwind', 'Firebase'],
    image: '/projects/message-me.webp',
    imagePosition: 'center top',
    link: 'https://message-me.pxxl.click',
    badge: 'Live',
  },
  {
    slug: 'scaffolding',
    title: 'Ykefolds',
    year: '2025',
    role: 'Frontend developer',
    kind: 'Industrial',
    summary: 'A corporate web presence for an industrial scaffolding contractor — services, projects and quote requests.',
    description:
      'An industrial services company with decades of work and no digital home. I built a fast, straightforward site that puts the work first: services, project photography and a clear route to a quote.',
    highlights: [
      'Service and project storytelling',
      'Quote-request flow for site managers',
      'Fast, dependency-light build',
    ],
    tags: ['JavaScript', 'HTML', 'CSS'],
    image: '/projects/scaffolding.webp',
    imagePosition: 'center top',
    link: 'https://scaffolding-22.vercel.app',
    badge: 'Live',
  },
];

export const CASE_STUDIES = {
  flowora: {
    context:
      'Most small businesses in Lagos run on a notebook, a WhatsApp thread and a payment link. The owner already knows the business — the software makes them retype that knowledge three times, then hands them a report they cannot read.',
    build:
      'I designed and built Flowora end-to-end: multi-tenant accounts, an online booking flow, Paystack payments, expense tracking and a reporting layer that turns daily activity into decisions. React and Tailwind on the client; Node, Express and MongoDB behind it.',
    detail:
      'Multi-tenancy was the first decision because it shapes every other one: a booking, a payment and an expense belong to a business, not a user. Keeping that boundary in the data model kept the interface simple — one workspace, one set of numbers.',
    next:
      'Offline-tolerant point-of-sale, printed receipts, and a faster onboarding path for a trader who has never used business software.',
    scope: ['Product design', 'Multi-tenant data model', 'Paystack integration', 'Reporting'],
  },
  primer: {
    context:
      'A classroom with forty students and one working connection. Teachers print worksheets; students lose them, wait a week for feedback, and forget what they got wrong.',
    build:
      'Primer turns one printed sheet into a full lesson. Every QR code is a self-contained problem bundle stored on the device, so scanning order never matters and a lost sheet only loses its own problems. Next.js App Router, a versioned service worker, and Supabase for sync when a connection exists.',
    detail:
      'The offline model is the product. Each problem had to validate itself without a server, and the next problem had to react to the misconception in the last answer — not merely whether it was right.',
    next: 'A teacher view that turns the class’s answers into a printable progress report.',
    scope: ['Offline-first architecture', 'Service worker', 'Adaptive practice', 'Print + QR'],
  },
  'second-life-naija': {
    context:
      'A persistent world is easy to fake and hard to keep honest. If the browser owns the economy, players find the seam within a day.',
    build:
      'Second Life Naija is a vertical slice: scarce goods, player assembly, an in-world phone and AI inhabitants that keep working while you are away. The PlayCanvas client renders; a Fastify + WebSocket server owns the truth; a shared TypeScript package holds the rules both sides run.',
    detail:
      'The renderer is a view, never the source of truth. Because the simulation rules are a shared package, the function that predicts a trade on the client is the same one that validates it on the server.',
    next: 'More streets, social systems, and the moderation tooling a world needs before it opens up.',
    scope: ['Authoritative server', 'Shared simulation package', 'SQLite + WAL', 'PlayCanvas client'],
  },
  batch: {
    context:
      'Market traders buy the same goods every week — alone, at retail. Bulk pricing already exists; what is missing is the coordination to reach it.',
    build:
      'Batch pools those orders. A trader joins a pool for bread or crayfish, watches it fill, and pays the bulk price when it closes. I built the pooling logic, the live fill and countdown states, the savings math and a seller dashboard.',
    detail:
      'The countdown is the product. It creates urgency without inventing it — the pool really does close — and the savings are shown before checkout, not after.',
    next: 'Payments, pickup logistics and a reputation layer for sellers.',
    scope: ['Pooling logic', 'Mobile-first buying flow', 'Seller dashboard', 'Price math'],
  },
  afrisocial: {
    context:
      'Afrisocial connects African creators and communities. The platform was already live when I joined, with real users and other engineers in the codebase.',
    build:
      'Backend contribution: tightening API behaviour, improving the data flows behind feeds and profiles, and shipping inside an existing production codebase.',
    detail:
      'The work was mostly restraint — read first, match the conventions already there, keep pull requests small enough to review. That is how you add to someone else’s system without leaving fingerprints.',
    scope: ['REST API work', 'Feed + profile data', 'Open-source collaboration'],
  },
  'eagle-altura': {
    context:
      'Land is emotional and high-stakes. A property brand needs to feel as solid online as the title it sells.',
    build:
      'I built the listing experience, advanced filtering and comparison, and the enquiry journey — with motion used sparingly enough to stay out of the way.',
    detail:
      'The photography is the hero. Every layout decision was about giving the property room and making the next step obvious.',
    next: 'Saved searches and a shortlist a buyer can share with family.',
    scope: ['Listing experience', 'Filtering + comparison', 'Enquiry flow', 'Editorial layout'],
  },
  gozymasterpiece: {
    context:
      'For a luxury accessories brand, the photography does the selling. The interface’s job is to disappear.',
    build:
      'I built a custom catalogue, product detail pages, cart and checkout around the brand — React, Tailwind and Redux, with image and page structure treated as part of the design.',
    detail:
      'Consistent crops, generous whitespace and a checkout that never asks the same question twice.',
    scope: ['Custom catalogue', 'Cart + checkout', 'Performance-minded images'],
  },
  'message-me': {
    context:
      'Messaging interfaces are state management with a friendly face: threads, presence, unread counts and the feeling that a message left the moment you hit send.',
    build:
      'I focused on the interface: conversation state, presence, unread counts and a compose flow that never makes you think about the software. React, Tailwind and Firebase.',
    detail:
      'Optimistic sends with honest delivery states. The interface should feel instant without lying about what the server knows.',
    scope: ['Realtime threads', 'Presence + unread', 'Compose flow'],
  },
  scaffolding: {
    context:
      'An industrial scaffolding contractor with decades of work and no digital home. Site managers need proof of capability and a fast route to a quote.',
    build:
      'A fast, straightforward site that puts the work first: services, project photography and a quote-request flow, built with plain HTML, CSS and JavaScript.',
    detail:
      'No framework was the right call. The page loads quickly on a site phone, and the quote form asks only what the team needs to price the job.',
    scope: ['Service + project pages', 'Quote flow', 'Dependency-light build'],
  },
};

export const EXPERIENCE = [
  {
    period: '2026 — Now',
    role: 'Founder & Lead Engineer',
    company: 'Flowora',
    note: 'Building business software for African SMEs — bookings, payments, expenses and reports. Product, frontend, API and infrastructure.',
    tags: ['React', 'Node.js', 'MongoDB', 'Paystack'],
  },
  {
    period: '2025 — Now',
    role: 'Freelance Full-stack Engineer',
    company: 'Independent',
    note: 'Shipping product sites and web apps for clients across real estate, commerce, education and services — from first sketch to deployment.',
    tags: ['React', 'TypeScript', 'Express', 'Vercel'],
  },
  {
    period: '2024 — 2025',
    role: 'Frontend Developer',
    company: 'Codar Tech Africa',
    note: 'Built and maintained responsive web applications, custom CMS solutions and client-facing interfaces in a deadline-driven team.',
    tags: ['JavaScript', 'React', 'Tailwind'],
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Ship the smallest real thing',
    body: 'A working slice beats a polished plan. Get it in front of people, learn, then make it beautiful.',
  },
  {
    number: '02',
    title: 'Performance is a feature',
    body: 'Fast is not a technical detail. It is the first thing a user feels and the last thing they forgive.',
  },
  {
    number: '03',
    title: 'Design and engineering are one job',
    body: 'The best interfaces come from people who understand the data model behind them. I work on both sides.',
  },
];

export const STACK = [
  {
    group: 'Frontend',
    blurb: 'Interfaces, motion and design systems',
    items: [
      { name: 'React', icon: SiReact, note: 'Product UI' },
      { name: 'TypeScript', icon: SiTypescript, note: 'Type-safe apps' },
      { name: 'JavaScript', icon: SiJavascript, note: 'The foundation' },
      { name: 'Next.js', icon: SiNextdotjs, note: 'App Router' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, note: 'Design systems' },
      { name: 'Framer Motion', icon: SiFramer, note: 'Motion' },
      { name: 'Vite', icon: SiVite, note: 'Build tooling' },
      { name: 'HTML / CSS', icon: SiHtml5, note: 'The basics, properly' },
    ],
  },
  {
    group: 'Backend',
    blurb: 'APIs, data and the rules between them',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, note: 'Runtime' },
      { name: 'Express', icon: SiExpress, note: 'REST APIs' },
      { name: 'Fastify', icon: SiFastify, note: 'Realtime services' },
      { name: 'MongoDB', icon: SiMongodb, note: 'Document data' },
      { name: 'PostgreSQL', icon: SiPostgresql, note: 'Relational data' },
      { name: 'Supabase', icon: SiSupabase, note: 'Auth + Postgres' },
      { name: 'SQLite', icon: SiSqlite, note: 'Embedded stores' },
      { name: 'Redis', icon: SiRedis, note: 'Caching' },
    ],
  },
  {
    group: 'Platform & craft',
    blurb: 'Shipping, tooling and the details',
    items: [
      { name: 'Git', icon: SiGit, note: 'Version control' },
      { name: 'GitHub', icon: SiGithub, note: 'Collaboration' },
      { name: 'Docker', icon: SiDocker, note: 'Environments' },
      { name: 'Vercel', icon: SiVercel, note: 'Deployment' },
      { name: 'VS Code', icon: VscCode, note: 'Daily driver' },
      { name: 'Figma', icon: null, note: 'Design handoff' },
      { name: 'Paystack', icon: null, note: 'Payments' },
      { name: 'REST', icon: null, note: 'API design' },
    ],
  },
];

export const CAPABILITIES = [
  'Product engineering',
  'API design',
  'Payments',
  'Performance',
  'Design systems',
  'Deployment',
];

export const TECH_MARQUEE = [
  'React', 'TypeScript', 'Node.js', 'MongoDB', 'Next.js', 'Tailwind',
  'Express', 'Fastify', 'PostgreSQL', 'Supabase', 'Framer Motion', 'Vite',
  'Docker', 'Vercel', 'Git', 'Paystack',
];
