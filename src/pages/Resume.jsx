import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data';
import { usePageMeta } from '../hooks/usePageMeta';

const EXPERIENCE = [
  {
    period: '2026 — Present',
    role: 'Founder & Lead Engineer',
    company: 'Flowora',
    points: [
      'Designed and shipped a business SaaS for African SMEs: online bookings, Paystack payments, expense tracking and reporting.',
      'Built the multi-tenant architecture, REST APIs and owner dashboards with React, Node.js, Express and MongoDB.',
      'Own product, frontend, backend and deployment — from first sketch to production.',
    ],
  },
  {
    period: '2022 — Present',
    role: 'Freelance Full-stack Engineer',
    company: 'Independent',
    points: [
      'Delivered 10+ client products across real estate, commerce, education and services.',
      'Owned design-to-deploy: interface, API, data model, performance and Vercel infrastructure.',
    ],
  },
  {
    period: 'Nov 2024 — Aug 2025',
    role: 'Frontend Developer',
    company: 'Codar Tech Africa',
    points: [
      'Built and maintained responsive web applications and custom CMS solutions for clients.',
      'Worked with design, client services and sales teams in a deadline-driven delivery environment.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'Primer',
    detail: 'Offline-first classroom PWA where students scan printed QR codes. Next.js 15, TypeScript, Supabase, service worker.',
  },
  {
    name: 'Second Life Naija',
    detail: 'Persistent 3D social world with an authoritative realtime server, shared simulation rules and SQLite persistence.',
  },
  {
    name: 'Batch',
    detail: 'Group-buying platform for market traders — pooled orders, live fill progress and bulk pricing.',
  },
  {
    name: 'Afrisocial',
    detail: 'Open-source backend contributor to a social platform for African creators and communities.',
  },
];

const SKILLS = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, Tailwind CSS, Framer Motion, Vite'],
  ['Backend', 'Node.js, Express, REST APIs, MongoDB, Supabase, SQLite, Redis'],
  ['Platform', 'Git, GitHub, Vercel, Paystack, Figma'],
  ['Practice', 'API design, performance, design systems, accessibility, responsive UI'],
];

function SectionTitle({ children }) {
  return (
    <h2 className="mono mb-4 border-b border-line pb-2 text-[9px] uppercase tracking-[0.2em] text-faint">
      {children}
    </h2>
  );
}

export default function Resume() {
  usePageMeta({
    title: 'Résumé — Ebube Peter, Full-Stack Engineer',
    description:
      'Résumé for Chibueze Ebubechukwu Peter (Ebube), a full-stack engineer in Lagos building SaaS, fintech and commerce products with React, Node.js and MongoDB.',
    path: '/resume',
  });

  return (
    <div className="pt-[72px] print:pt-0">
      <div className="container-x max-w-[880px] py-12 print:max-w-none print:py-0">
        <div className="no-print mb-8 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-cream"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/cv" className="btn btn-ghost h-9 px-4 py-0 text-[12px]">
              Front-end CV <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-accent h-9 px-4 py-0 text-[12px]"
            >
              Save as PDF <Download size={14} />
            </button>
          </div>
        </div>

        <article className="resume-card card p-7 sm:p-10 print:border-0 print:p-0">
          <header className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                Chibueze Ebubechukwu Peter
              </h1>
              <p className="mt-2 text-[13px] text-accent-text">Full-stack Engineer</p>
            </div>
            <div className="mono space-y-1 text-[9.5px] leading-relaxed text-muted sm:text-right">
              <p>{PROFILE.location}</p>
              <p>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-cream">
                  {PROFILE.email}
                </a>
              </p>
              <p>{PROFILE.phone}</p>
              <p>
                <a href="https://github.com/ebubexo1" className="hover:text-cream">
                  github.com/ebubexo1
                </a>
              </p>
            </div>
          </header>

          <section className="mt-7">
            <SectionTitle>Summary</SectionTitle>
            <p className="max-w-[70ch] text-[12.5px] leading-relaxed text-muted">
              Full-stack engineer with 4+ years building production web applications end-to-end.
              Founder of Flowora, a business SaaS for African SMEs. Comfortable across React and
              Next.js on the frontend and Node.js, Express, MongoDB and Supabase on the
              backend. I care about performance, clean data models and the details users feel.
            </p>
          </section>

          <section className="mt-7">
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-5">
              {EXPERIENCE.map((entry) => (
                <div key={`${entry.company}-${entry.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[13.5px] font-semibold">
                      {entry.role} <span className="font-normal text-muted">· {entry.company}</span>
                    </h3>
                    <span className="mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
                      {entry.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[12px] leading-relaxed text-muted">
                        <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <SectionTitle>Selected projects</SectionTitle>
            <div className="space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.name} className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-4">
                  <h3 className="text-[12.5px] font-semibold">{project.name}</h3>
                  <p className="text-[12px] leading-relaxed text-muted">{project.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <SectionTitle>Skills</SectionTitle>
            <div className="space-y-2.5">
              {SKILLS.map(([group, list]) => (
                <div key={group} className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-4">
                  <h3 className="mono text-[9px] uppercase tracking-[0.14em] text-faint">{group}</h3>
                  <p className="text-[12px] leading-relaxed text-muted">{list}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <SectionTitle>Education</SectionTitle>
              <h3 className="text-[12.5px] font-semibold">BSc Computer Science</h3>
              <p className="mt-0.5 text-[11.5px] text-muted">
                National Open University of Nigeria · Lagos
              </p>
            </div>
            <div>
              <SectionTitle>Certification</SectionTitle>
              <h3 className="text-[12.5px] font-semibold">Frontend Development</h3>
              <p className="mt-0.5 text-[11.5px] text-muted">Codar Tech Africa</p>
            </div>
          </section>

          <footer className="mt-8 border-t border-line pt-4">
            <p className="mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
              Live portfolio: chibueze-ebubechukwu-portfilo.vercel.app · References available on request
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
