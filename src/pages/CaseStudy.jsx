import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, PROJECTS, PROFILE } from '../data';
import { usePageMeta } from '../hooks/usePageMeta';
import SecondLifeCover from '../components/SecondLifeCover';

function MetaRow({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0">
      <dt className="mono text-[9px] uppercase tracking-[0.16em] text-faint">{label}</dt>
      <dd className="text-right text-[12.5px] font-medium">{value}</dd>
    </div>
  );
}

function Section({ index, eyebrow, children }) {
  return (
    <section className="grid gap-4 border-t border-line pt-8 sm:grid-cols-[92px_1fr] sm:gap-8">
      <div className="mono flex items-start gap-3 text-[9px] uppercase tracking-[0.18em] text-faint">
        <span className="text-accent-text">{index}</span>
        <span className="pt-px">{eyebrow}</span>
      </div>
      <div>{children}</div>
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = PROJECTS.find((entry) => entry.slug === slug);
  const study = project ? CASE_STUDIES[project.slug] : null;

  usePageMeta({
    title: project ? `${project.title} — Case study · Ebube Peter` : 'Case study · Ebube Peter',
    description: project ? `${project.summary} ${project.kind} project by Ebube Peter.` : PROFILE.intro,
    path: `/work/${slug}`,
  });

  if (!project || !study) return <Navigate to="/" replace />;

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="pt-[72px]">
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full"
          style={{ background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
        />
        <div className="container-x relative py-12 sm:py-16">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-cream"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>

          <div className="mono mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] uppercase tracking-[0.18em] text-muted">
            <span className="text-accent-text">Case study</span>
            <span className="h-px w-5 bg-line-strong" />
            <span>{project.kind}</span>
            <span className="text-faint">·</span>
            <span>{project.year}</span>
            <span className="hidden text-faint sm:inline">·</span>
            <span className="hidden sm:inline">{project.role}</span>
          </div>

          <h1 className="display mt-5 max-w-[18ch] text-[clamp(2.6rem,6.4vw,4.8rem)]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-[58ch] text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={project.live === false ? project.repo : project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              {project.live === false ? 'View repository' : 'Visit live site'} <ArrowUpRight size={14} />
            </a>
            {project.live !== false && project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
              >
                Source ↗
              </a>
            ) : null}
            <span className="mono inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-faint">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {project.badge}
            </span>
          </div>
        </div>
      </header>

      <div className="container-x py-10 sm:py-14">
        <figure className="overflow-hidden rounded-[18px] border border-line bg-surface">
          <div className="aspect-[16/9] w-full overflow-hidden">
            {project.cover === 'second-life' ? (
              <SecondLifeCover />
            ) : (
              <img
                src={project.image}
                alt={`${project.title} — ${project.kind}`}
                className="h-full w-full object-cover"
                style={{ objectPosition: project.imagePosition }}
                decoding="async"
              />
            )}
          </div>
        </figure>

        <div className="mt-14 grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <span className="mono text-[9px] uppercase tracking-[0.2em] text-faint">At a glance</span>
              <dl className="mt-4">
                <MetaRow label="Year" value={project.year} />
                <MetaRow label="Role" value={project.role} />
                <MetaRow label="Type" value={project.kind} />
                <MetaRow label="Status" value={project.badge} />
              </dl>
            </div>

            <div className="mt-6">
              <span className="mono text-[9px] uppercase tracking-[0.2em] text-faint">Scope</span>
              <ul className="mt-3 space-y-2">
                {study.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12.5px] text-muted">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <span className="mono text-[9px] uppercase tracking-[0.2em] text-faint">Stack</span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <article className="space-y-10">
            <Section index="01" eyebrow="Context">
              <p className="text-[15px] leading-relaxed text-muted">{study.context}</p>
            </Section>

            <Section index="02" eyebrow="The build">
              <p className="text-[15px] leading-relaxed text-muted">{study.build}</p>

              <ul className="mt-6 space-y-3 border-l border-line pl-5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="text-[13.5px] leading-relaxed text-cream/90">
                    {highlight}
                  </li>
                ))}
              </ul>
            </Section>

            <Section index="03" eyebrow="What mattered">
              <p className="text-[15px] leading-relaxed text-muted">{study.detail}</p>
            </Section>

            {study.next ? (
              <Section index="04" eyebrow="What’s next">
                <p className="text-[15px] leading-relaxed text-muted">{study.next}</p>
              </Section>
            ) : null}
          </article>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[42ch] text-[13px] leading-relaxed text-muted">
            Building something in this space? I&apos;d like to hear about it.
          </p>
          <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost">
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </div>

        <Link
          to={`/work/${next.slug}`}
          className="group mt-14 flex flex-col gap-4 rounded-[18px] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Next case study</span>
            <p className="mt-2 text-[clamp(1.4rem,2.6vw,2rem)] font-semibold tracking-[-0.03em]">
              {next.title}
            </p>
            <p className="mt-1 text-[12.5px] text-muted">
              {next.kind} · {next.year}
            </p>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-all group-hover:border-accent group-hover:text-accent-text">
            <ArrowRight size={17} />
          </span>
        </Link>
      </div>
    </div>
  );
}
