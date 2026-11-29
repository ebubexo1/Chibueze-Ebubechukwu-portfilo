import { CAPABILITIES, STACK } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Stack() {
  return (
    <section id="stack" className="border-b border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Stack"
          title={
            <>
              The tools I <span className="serif text-accent-text">reach for</span>.
            </>
          }
          note="A deliberately small toolkit, used deeply — from the first component to the deploy."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {STACK.map((group, groupIndex) => (
            <Reveal key={group.group} delay={groupIndex * 0.08}>
              <div>
                <div className="flex items-baseline justify-between border-b border-line pb-3">
                  <h3 className="text-[14px] font-medium tracking-tight">{group.group}</h3>
                  <span className="mono text-[9px] text-faint">0{groupIndex + 1}</span>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">{group.blurb}</p>

                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="group/item flex items-center gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[7px] border border-line bg-surface text-muted transition-colors group-hover/item:border-accent group-hover/item:text-accent-text">
                        {item.icon ? <item.icon size={13} /> : <span className="h-1 w-1 rounded-full bg-current" />}
                      </span>
                      <span className="text-[13px]">{item.name}</span>
                      <span className="mono ml-auto text-right text-[8.5px] uppercase tracking-[0.1em] text-faint">
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 border-t border-line pt-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="label">Capabilities</span>
              <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted">
                What that toolkit is actually for, day to day.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:max-w-[520px] sm:justify-end">
              {CAPABILITIES.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11px] text-muted transition-colors hover:border-accent hover:text-cream"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
