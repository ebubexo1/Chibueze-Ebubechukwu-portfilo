import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV, PROFILE } from '../data';
import { useScrollSpy } from '../hooks/useScrollSpy';

const NAV_IDS = NAV.map((item) => item.id);
const IS_MAC =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

export default function Navbar({ theme, toggleTheme, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const active = useScrollSpy(NAV_IDS);
  const onHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!onHome) {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>

      <header
        className={`no-print fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${
          scrolled || !onHome ? 'nav-glass border-b border-line' : 'border-b border-transparent'
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go('top')}
            className="group flex items-center gap-2.5 text-left"
            aria-label="Ebube Peter — back to top"
          >
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent text-[12px] font-bold tracking-tight text-accent-ink transition-transform duration-300 group-hover:-rotate-6">
              EP
            </span>
            <span className="hidden text-[13px] font-medium tracking-tight sm:block">Ebube Peter</span>
            <span className="mono hidden text-[9px] uppercase tracking-[0.18em] text-faint md:block">
              Full-stack
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((item) => {
              const isActive = onHome && active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                    isActive ? 'text-cream' : 'text-muted hover:text-cream'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-cream sm:flex"
              aria-label="Open command menu"
            >
              <Search size={13} />
              <span className="mono text-[10px]">{IS_MAC ? '⌘K' : 'Ctrl K'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-cream"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => go('contact')}
              className="btn btn-accent hidden h-9 px-4 py-0 text-[12px] sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-cream md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-[150] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[360px] flex-col border-l border-line bg-ink px-6 pb-8 pt-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent text-[12px] font-bold text-accent-ink">
                    EP
                  </span>
                  <span className="text-[13px] font-medium">Ebube Peter</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted"
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="mt-12 flex flex-col" aria-label="Mobile">
                {NAV.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className="group flex items-center justify-between border-b border-line py-4 text-left"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="mono text-[9px] text-faint">0{index + 1}</span>
                      <span className="text-2xl font-medium tracking-tight">{item.label}</span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
                    />
                  </button>
                ))}
              </nav>

              <div className="mt-auto space-y-5 pt-10">
                <Link
                  to="/resume"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-ghost w-full"
                >
                  View résumé <ArrowUpRight size={14} />
                </Link>
                <div>
                  <p className="label">Direct</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1.5 block text-[13px] text-muted hover:text-cream"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent-text"
                    >
                      <social.icon size={15} />
                    </a>
                  ))}
                </div>
                <p className="flex items-center gap-2 text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  Available for select projects
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
