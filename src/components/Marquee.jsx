import { TECH_MARQUEE } from '../data';

export default function Marquee() {
  return (
    <div className="border-y border-line bg-ink-soft py-4">
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {TECH_MARQUEE.map((tech) => (
                <span key={`${copy}-${tech}`} className="flex items-center">
                  <span className="mono px-6 text-[9px] uppercase tracking-[0.22em] text-muted">
                    {tech}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
