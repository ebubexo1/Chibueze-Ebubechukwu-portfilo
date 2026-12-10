import { Fragment, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();

  const rotateX = useSpring(0, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 18 });

  const handleGlow = (event) => {
    const node = sectionRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    node.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  const handleTilt = (event) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 7);
    rotateX.set(py * -7);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleGlow}
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12 lg:pt-24"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
      <div aria-hidden="true" className="absolute inset-0 hero-glow" />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="pill inline-flex items-center gap-2 rounded-full px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Available for select projects
                </span>
              </span>
              <span className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-faint">
                <MapPin size={10} /> Lagos, NG · WAT
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="display mt-7 text-[clamp(2.75rem,6.3vw,5.15rem)] text-balance"
            >
              <span className="block">I build products</span>
              <span className="block">
                that feel <span className="serif brush-underline text-accent-text">inevitable</span>.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-[54ch] text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[17px]"
            >
              {PROFILE.intro}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-accent">
                See selected work <ArrowDownRight size={15} />
              </a>
              <Link to="/resume" className="btn btn-ghost">
                Résumé <Download size={14} />
              </Link>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-1.5 px-2 py-2 text-[13px] text-muted transition-colors hover:text-cream"
              >
                or email me
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4"
            >
              {PROFILE.stats.map((stat, index) => (
                <Fragment key={stat.label}>
                  {index > 0 ? <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" /> : null}
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2">
                    <span className="text-2xl font-semibold tracking-tight">{stat.value}</span>
                    <span className="mono text-[8.5px] uppercase leading-tight tracking-[0.12em] text-faint sm:text-[9px] sm:tracking-[0.16em]">
                      {stat.label}
                    </span>
                  </div>
                </Fragment>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-auto lg:mr-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 h-full w-full rounded-[10px] border"
              style={{ borderColor: 'var(--accent)', opacity: 0.45 }}
            />

            <div
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              style={{ perspective: 900 }}
              className="relative"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-[10px] border border-line bg-surface"
              >
                <img
                  src="/projects/portrait.webp"
                  alt={`${PROFILE.name}, full-stack engineer`}
                  className="aspect-[4/5] w-full object-cover object-top grayscale"
                  fetchPriority="high"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent"
                />

                <a
                  href="https://floworax.com.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[10px] border border-white/15 bg-black/45 px-3 py-2.5 backdrop-blur-md transition-colors hover:bg-black/65"
                >
                  <div>
                    <p className="mono text-[8px] uppercase tracking-[0.18em] text-white/55">
                      Currently building
                    </p>
                    <p className="text-[13px] font-medium text-white">Flowora — business SaaS</p>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              </motion.div>
            </div>

            <div className="float-soft absolute -left-4 top-6 hidden items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.7)] sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-accent-soft text-accent-text">
                <Sparkles size={13} />
              </span>
              <div>
                <p className="mono text-[8px] uppercase tracking-[0.14em] text-faint">Shipping since</p>
                <p className="text-xs font-semibold leading-tight">2022</p>
              </div>
            </div>

            <div className="mono mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-faint">
              <span>Portrait — Lagos, 2026</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-accent" /> Open to work
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="mono text-[8px] uppercase tracking-[0.28em] text-faint">Scroll</span>
        <span className="h-9 w-px bg-gradient-to-b from-line-strong to-transparent" />
      </div>
    </section>
  );
}
