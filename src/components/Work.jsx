import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import SecondLifeCover from './SecondLifeCover';

function FeaturedProject({ project }) {
  return (
    <Reveal className="mt-12">
      <article className="group grid overflow-hidden rounded-[22px] border border-line bg-surface lg:grid-cols-[1.08fr_1fr]">
        <Link
          to={`/work/${project.slug}`}
          className="relative block min-h-[280px] overflow-hidden border-b border-line bg-ink-soft sm:min-h-[360px] lg:min-h-[460px] lg:border-b-0 lg:border-r"
          aria-label={`Read the ${project.title} case study`}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.kind}`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-expo group-hover:scale-[1.035]"
            style={{ objectPosition: project.imagePosition }}
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 mono text-[8px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {project.badge}
          </span>
        </Link>

        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
          <div className="mono flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-muted">
            <span className="text-accent-text">{project.year}</span>
            <span className="h-px w-5 bg-line-strong" />
            <span>{project.kind}</span>
            <span className="ml-auto hidden text-faint sm:block">{project.role}</span>
          </div>

          <h3 className="mt-4 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold tracking-[-0.04em]">
            <Link to={`/work/${project.slug}`} className="transition-colors hover:text-accent-text">
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-[14px] leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5 text-[13px] text-muted">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link to={`/work/${project.slug}`} className="btn btn-accent">
              Read case study <ArrowRight size={14} />
            </Link>
            {project.live === false ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
              >
                Source ↗
              </a>
            ) : (
              <>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
                >
                  Live site ↗
                </a>
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
                  >
                    Source ↗
                  </a>
                ) : null}
              </>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={(index % 2) * 0.06}>
      <article className="group">
        <Link
          to={`/work/${project.slug}`}
          className="relative block overflow-hidden rounded-[14px] border border-line bg-surface"
          aria-label={`Read the ${project.title} case study`}
        >
          <div className="aspect-[16/10] overflow-hidden">
            {project.cover === 'second-life' ? (
              <SecondLifeCover />
            ) : (
              <img
                src={project.image}
                alt={`${project.title} — ${project.kind}`}
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-expo group-hover:scale-[1.04]"
                style={{ objectPosition: project.imagePosition }}
                loading="lazy"
                decoding="async"
              />
            )}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 mono text-[8px] uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
            {String(index).padStart(2, '0')}
          </span>
          <span className="absolute bottom-3 right-3 flex translate-y-2 items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 mono text-[8px] uppercase tracking-[0.14em] text-accent-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Case study <ArrowUpRight size={10} />
          </span>
        </Link>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3 className="text-[17px] font-semibold tracking-tight">
                <Link to={`/work/${project.slug}`} className="transition-colors hover:text-accent-text">
                  {project.title}
                </Link>
              </h3>
              <span className="mono text-[9px] uppercase tracking-[0.14em] text-faint">
                {project.year}
              </span>
              <span className="mono text-[9px] uppercase tracking-[0.14em] text-accent-text">
                {project.badge}
              </span>
            </div>
            <p className="mt-1.5 max-w-[46ch] text-[13px] leading-relaxed text-muted line-clamp-2">
              {project.summary}
            </p>
          </div>
          <Link
            to={`/work/${project.slug}`}
            aria-label={`Read the ${project.title} case study`}
            className="mt-1 shrink-0 text-faint transition-colors hover:text-accent-text group-hover:text-accent-text"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mono mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] uppercase tracking-[0.12em] text-faint">
          {project.tags.map((tag, tagIndex) => (
            <Fragment key={tag}>
              {tagIndex > 0 ? <span className="h-0.5 w-0.5 rounded-full bg-faint" /> : null}
              <span>{tag}</span>
            </Fragment>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export default function Work() {
  const featured = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
  const rest = PROJECTS.filter((project) => project !== featured);

  return (
    <section id="work" className="relative border-b border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="Selected work"
          title={
            <>
              Shipped, live, and <span className="serif text-accent-text">in use</span>.
            </>
          }
          note="Nine products across SaaS, fintech, commerce and open source — built end-to-end or as part of a team."
        />

        <FeaturedProject project={featured} />

        <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {rest.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index + 2} />
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[9px] uppercase tracking-[0.18em] text-faint">
            More experiments and client work on GitHub
          </p>
          <a
            href="https://github.com/ebubexo1"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[13px] font-medium"
          >
            Browse repositories
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
