export default function SecondLifeCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080d09]">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,242,77,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(201,242,77,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          transform: 'perspective(500px) rotateX(60deg) scale(1.8)',
          transformOrigin: '50% 100%',
          WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 80%)',
          maskImage: 'linear-gradient(to top, black 10%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(201,242,77,0.16), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#070b08] via-transparent to-[#080d09]/30"
      />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-3 pl-14">
          <span className="mono text-[8px] uppercase tracking-[0.24em] text-[#c9f24d]/80">
            Persistent world
          </span>
          <span className="mono text-[8px] tracking-[0.12em] text-white/35">06°27′N 03°21′E</span>
        </div>

        <div>
          <div className="mono text-[9px] uppercase tracking-[0.3em] text-white/45">Opebi Street</div>
          <div className="mt-1.5 text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#f2f0e9]">
            Second
            <br />
            Life<span className="text-[#c9f24d]">.</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9f24d] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#c9f24d]" />
            </span>
            <span className="mono text-[8px] uppercase tracking-[0.18em] text-white/45">
              Simulation online
            </span>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#c9f24d]/40" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#c9f24d]/40" />
    </div>
  );
}
