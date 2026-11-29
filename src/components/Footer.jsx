import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV, PROFILE } from '../data';

export default function Footer({ onNavigate }) {
  return (
    <footer className="no-print border-t border-line">
      <div className="container-x py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-accent text-[12px] font-bold text-accent-ink">
                EP
              </span>
              <span className="text-[13px] font-medium">Ebube Peter</span>
            </div>
            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-muted">
              Full-stack engineer building for the African web. Currently founding Flowora.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline mt-4 inline-block text-[13px]"
            >
              {PROFILE.email}
            </a>
          </div>

          <div>
            <span className="label">Navigate</span>
            <ul className="mt-3 space-y-2">
              {NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[12px] text-muted transition-colors hover:text-cream"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/resume"
                  className="text-[12px] text-muted transition-colors hover:text-cream"
                >
                  Résumé
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <span className="label">Elsewhere</span>
            <ul className="mt-3 space-y-2">
              {PROFILE.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[12px] text-muted transition-colors hover:text-cream"
                  >
                    {social.name}
                    <ArrowUpRight
                      size={11}
                      className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[8.5px] uppercase tracking-[0.16em] text-faint">
            © {new Date().getFullYear()} Ebube Peter · Lagos, Nigeria
          </p>
          <p className="mono text-[8.5px] uppercase tracking-[0.16em] text-faint">
            React · Vite · Tailwind · Framer Motion
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mono inline-flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-cream"
          >
            Back to top <ArrowUp size={11} />
          </button>
        </div>
      </div>
    </footer>
  );
}
