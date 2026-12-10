import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, Printer } from 'lucide-react';
import { PROFILE } from '../data';
import { usePageMeta } from '../hooks/usePageMeta';

const EMAIL = PROFILE.email;
const PHONE = PROFILE.phone;
const GITHUB = 'https://github.com/ebubexo1';
const LINKEDIN = 'https://www.linkedin.com/in/chibueze-ebubechukwu-peter-836a9739b/';

const EXPERIENCE = [
  {
    period: '2026 — Present',
    role: 'Founder & Lead Engineer',
    company: 'Flowora',
    meta: 'Lagos, Nigeria · Remote',
    points: [
      'Designed and shipped the front end of a business SaaS: multi-tenant dashboard, booking flow, Paystack checkout, expenses and reporting.',
      'Built the component system and data layer with React, TypeScript, Tailwind and REST APIs, keeping the interface consistent as the product grew.',
      'Own product, front end, API and deployment end-to-end, from first sketch to production.',
    ],
  },
  {
    period: '2022 — Present',
    role: 'Front-End / Full-Stack Engineer',
    company: 'Independent',
    meta: 'Remote',
    points: [
      'Delivered 10+ client products across real estate, commerce, education and services, from first sketch to deployment.',
      'Built responsive, accessible interfaces in React, Next.js, TypeScript and Tailwind; integrated REST APIs, payments and CMS content.',
      'Worked directly with founders and designers, turning brand and requirements into shipped UI.',
    ],
  },
  {
    period: 'Nov 2024 — Aug 2025',
    role: 'Front-End Developer',
    company: 'Codar Tech Africa',
    meta: 'Lagos, Nigeria',
    points: [
      'Built and maintained responsive web applications and custom CMS solutions for client projects.',
      'Shipped inside a deadline-driven team alongside design, client services and sales.',
    ],
  },
];

const WORK = [
  {
    name: 'Flowora',
    detail: 'SaaS dashboard, booking and payments for African SMEs.',
    stack: 'React · TypeScript · Tailwind · Paystack',
  },
  {
    name: 'Primer',
    detail: 'Offline-first classroom PWA reached by scanning printed QR codes.',
    stack: 'Next.js · TypeScript · Supabase · Service worker',
  },
  {
    name: 'Eagle Altura',
    detail: 'Property listing experience with advanced filtering, comparison and enquiries.',
    stack: 'React · Tailwind · REST',
  },
  {
    name: 'Gozy Masterpiece',
    detail: 'Luxury commerce catalogue, cart and checkout built around the photography.',
    stack: 'React · Redux · Tailwind',
  },
];

const SKILLS = [
  ['Languages', 'TypeScript, JavaScript (ES6+), HTML5, CSS3'],
  ['Frameworks & UI', 'React, Next.js, Tailwind CSS, Redux, Framer Motion, Vite'],
  [
    'Front-end practice',
    'Component architecture, state management, responsive design, accessibility, performance, REST integration, design systems',
  ],
  [
    'Angular readiness',
    'Strong TypeScript, component composition and reactive state; ramping up on Angular services, dependency injection and RxJS',
  ],
  ['Also', 'Node.js, Express, MongoDB, Supabase, SQLite, Git/GitHub, Vercel, Paystack'],
];

function SectionTitle({ children }) {
  return (
    <h2 className="mono mb-3 border-b border-[#d8d8d2] pb-1.5 text-[8px] font-medium uppercase tracking-[0.22em] text-[#6b6b63] print:text-[7.5px]">
      {children}
    </h2>
  );
}

export default function Cv() {
  usePageMeta({
    title: 'Front-End CV — Ebube Peter',
    description:
      'Front-end CV for Chibueze Ebubechukwu Peter (Ebube): 4+ years building production interfaces with TypeScript, React and Next.js.',
    path: '/cv',
  });

  return (
    <div className="min-h-screen pt-[72px] print:min-h-0 print:pt-0">
      <div className="mx-auto max-w-[900px] px-4 py-10 print:max-w-none print:p-0">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/resume"
            className="group inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-cream"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            Résumé
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="/Ebube-Peter-Frontend-CV.pdf"
              download
              className="btn btn-accent h-9 px-4 py-0 text-[12px]"
            >
              Download PDF <Download size={14} />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-ghost h-9 px-4 py-0 text-[12px]"
            >
              Print <Printer size={14} />
            </button>
          </div>
        </div>

        <article className="resume-card mx-auto max-w-[820px] bg-white px-9 py-9 text-[#151515] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:px-11 sm:py-10 print:max-w-none print:px-0 print:py-0">
          <header className="border-b-2 border-[#151515] pb-4">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h1 className="text-[clamp(1.55rem,3.4vw,2rem)] font-bold leading-[0.98] tracking-[-0.04em] print:text-[26px]">
                  Chibueze Ebubechukwu Peter
                </h1>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#55554e] print:text-[9px]">
                  Front-End Engineer · TypeScript &amp; React
                </p>
              </div>
              <div className="mono shrink-0 space-y-0.5 text-right text-[8px] leading-[1.7] text-[#4a4a45] print:text-[7.5px]">
                <p>Lagos, Nigeria · Remote</p>
                <p>
                  <a href={`mailto:${EMAIL}`} className="hover:text-[#111]">
                    {EMAIL}
                  </a>
                </p>
                <p>{PHONE}</p>
              </div>
            </div>

            <div className="mono mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[7.5px] uppercase tracking-[0.12em] text-[#555] print:text-[7px]">
              <a href={PROFILE.site} className="hover:text-[#111]">
                portfolio ↗
              </a>
              <span className="text-[#bbb]">/</span>
              <a href={GITHUB} className="hover:text-[#111]">
                github ↗
              </a>
              <span className="text-[#bbb]">/</span>
              <a href={LINKEDIN} className="hover:text-[#111]">
                linkedin ↗
              </a>
            </div>
          </header>

          <section className="mt-4 break-inside-avoid">
            <SectionTitle>Profile</SectionTitle>
            <p className="text-[10px] leading-[1.65] text-[#2c2c2a] print:text-[9px]">
              Front-end engineer with 4+ years building production interfaces in TypeScript and
              React/Next.js. I own the whole surface: component systems, state, API integration,
              accessibility and performance — shipped for SaaS, commerce and social products used
              across Africa. Angular-ready, with the TypeScript, component and reactive-state
              foundations already in place.
            </p>
          </section>

          <section className="mt-4 break-inside-avoid">
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-3">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.period}`} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[10.5px] font-bold leading-snug print:text-[9.5px]">
                      {job.role} <span className="font-medium text-[#555]">· {job.company}</span>
                    </p>
                    <span className="mono shrink-0 text-[7px] uppercase tracking-[0.12em] text-[#777] print:text-[6.5px]">
                      {job.period}
                    </span>
                  </div>
                  <p className="mono mt-0.5 text-[7px] uppercase tracking-[0.12em] text-[#8a8a82] print:text-[6.5px]">
                    {job.meta}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-3 text-[9.5px] leading-[1.55] text-[#333] print:text-[8.5px]"
                      >
                        <span className="absolute left-0 top-[7px] h-[3px] w-[3px] rounded-full bg-[#151515]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4 break-inside-avoid">
            <SectionTitle>Selected work</SectionTitle>
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {WORK.map((project) => (
                <div key={project.name} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[10px] font-bold leading-snug print:text-[9px]">
                      {project.name}
                    </p>
                    <span className="mono text-[6.5px] uppercase tracking-[0.1em] text-[#8a8a82]">
                      {project.stack}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9px] leading-[1.5] text-[#444] print:text-[8px]">
                    {project.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4 break-inside-avoid">
            <SectionTitle>Skills</SectionTitle>
            <dl className="space-y-1.5">
              {SKILLS.map(([label, value]) => (
                <div key={label} className="grid gap-x-4 sm:grid-cols-[92px_1fr]">
                  <dt className="mono text-[7px] uppercase tracking-[0.12em] text-[#777] print:text-[6.5px]">
                    {label}
                  </dt>
                  <dd className="text-[9px] leading-[1.5] text-[#333] print:text-[8px]">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#d8d8d2] pt-3">
            <p className="mono text-[6.5px] uppercase tracking-[0.14em] text-[#8a8a82]">
              Available remotely · Lagos (WAT) · immediate start
            </p>
            <a
              href={PROFILE.site}
              className="mono inline-flex items-center gap-1 text-[6.5px] uppercase tracking-[0.14em] text-[#555] hover:text-[#111]"
            >
              selected work at {PROFILE.site.replace('https://', '')} <ArrowUpRight size={8} />
            </a>
          </footer>
        </article>
      </div>
    </div>
  );
}
