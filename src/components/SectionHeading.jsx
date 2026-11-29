export default function SectionHeading({ index, label, title, note, className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className="mono text-[10px] uppercase tracking-[0.2em] text-accent-text">{index}</span>
        <span className="h-px w-7 bg-line-strong" />
        <span className="label">{label}</span>
      </div>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="max-w-2xl text-balance text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          {title}
        </h2>
        {note ? (
          <p className="max-w-xs text-pretty text-[13px] leading-relaxed text-muted sm:pb-1.5 sm:text-right">
            {note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
