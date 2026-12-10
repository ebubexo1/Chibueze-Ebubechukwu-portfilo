import { ArrowUpRight, MapPin } from 'lucide-react';
import { EXPERIENCE, PRINCIPLES, PROFILE } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const PROFILE_ROWS = [
  ['Role', 'Full-stack engineer'],
  ['Base', 'Lagos, Nigeria'],
  ['Focus', 'SaaS · Fintech · Commerce'],
  ['Currently', 'Founder, Flowora'],
  ['Education', 'BSc Computer Science, NOUN'],
];

export default function About() {
  return (
    <section id="about" className="border-b border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="About"
          title={
            <>
              Engineering with <span className="serif text-accent-text">taste</span>.
            </>
          }
          note="Four years of shipping, one SaaS founded, and a bias for the details most people skip."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.32] tracking-[-0.025em] text-balance">
              I care about the last 10% — the part people{' '}
              <span className="serif text-accent-text">feel</span>.
            </p>
            <p className="mt-6 max-w-[62ch] text-[14px] leading-relaxed text-muted">
              {PROFILE.longBio}
            </p>
            <p className="mt-4 max-w-[62ch] text-[14px] leading-relaxed text-muted">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
              <span className="flex items-center gap-2 text-[12px] text-muted">
                <MapPin size={13} className="text-accent-text" />
                {PROFILE.location} · WAT
              </span>
              <span className="flex items-center gap-2 text-[12px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {PROFILE.availability}
              </span>
              <span className="mono text-[9px] uppercase tracking-[0.16em] text-faint">
                Open source · Hackathons · Freelance
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <span className="mono text-[9px] uppercase tracking-[0.2em] text-faint">Profile</span>
                <span className="mono text-[9px] text-faint">v2026</span>
              </div>

              <dl className="mt-5">
                {PROFILE_ROWS.map(([term, value]) => (
                  <div
                    key={term}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0"
                  >
                    <dt className="mono text-[9px] uppercase tracking-[0.16em] text-faint">{term}</dt>
                    <dd className="text-right text-[12.5px] font-medium">{value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href={`mailto:${PROFILE.email}`}
                className="group mt-5 flex items-center justify-between rounded-xl border border-line bg-ink-soft px-4 py-3 transition-colors hover:border-accent"
              >
                <span className="text-[12px] font-medium">Say hello</span>
                <ArrowUpRight
                  size={14}
                  className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
                />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <div className="flex items-center gap-3">
            <span className="label">Experience</span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div>
            {EXPERIENCE.map((entry, index) => (
              <Reveal key={`${entry.company}-${entry.period}`} delay={index * 0.05}>
                <div className="group grid gap-3 border-b border-line py-7 sm:grid-cols-[132px_1fr] sm:gap-8">
                  <span className="mono pt-0.5 text-[9px] uppercase tracking-[0.16em] text-faint">
                    {entry.period}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[17px] font-medium tracking-tight">{entry.role}</h3>
                      <span className="text-[12px] text-accent-text">{entry.company}</span>
                    </div>
                    <p className="mt-2 max-w-[64ch] text-[13.5px] leading-relaxed text-muted">
                      {entry.note}
                    </p>
                    <div className="mono mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[9px] uppercase tracking-[0.12em] text-faint">
                      {entry.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <div className="grid gap-3 py-7 sm:grid-cols-[132px_1fr] sm:gap-8">
              <span className="mono pt-0.5 text-[9px] uppercase tracking-[0.16em] text-faint">
                Education
              </span>
              <div>
                <h3 className="text-[17px] font-medium tracking-tight">BSc Computer Science</h3>
                <p className="mt-1 text-[13px] text-muted">
                  National Open University of Nigeria · Lagos
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 0.08}>
              <div className="border-t border-line pt-5">
                <span className="mono text-[9px] text-accent-text">{principle.number}</span>
                <h3 className="mt-3 text-[15px] font-medium tracking-tight">{principle.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
