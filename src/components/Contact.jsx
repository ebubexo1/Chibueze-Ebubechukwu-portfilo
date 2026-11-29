import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Loader2, Send } from 'lucide-react';
import { PROFILE } from '../data';
import { submitContactForm, apiConfigured } from '../lib/api';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mono mb-2 block text-[9px] uppercase tracking-[0.16em] text-faint">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  'w-full rounded-xl border border-line bg-ink-soft px-4 py-3.5 text-[13.5px] text-cream outline-none transition-colors placeholder:text-faint focus:border-accent';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const copyTimer = useRef(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 20000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setError('');

    if (!apiConfigured) {
      const subject = encodeURIComponent(`Project enquiry — ${payload.name}`);
      const body = encodeURIComponent(
        `${payload.message}\n\n— ${payload.name}\n${payload.email}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }

    try {
      await submitContactForm(payload);
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />

      <div className="container-x relative">
        <SectionHeading
          index="04"
          label="Contact"
          title={
            <>
              Let&apos;s build something{' '}
              <span className="serif text-accent-text">worth shipping</span>.
            </>
          }
          note="Have a product in mind, a role to fill, or a problem that will not leave you alone? Tell me about it."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
          <Reveal>
            <p className="max-w-[48ch] text-[14px] leading-relaxed text-muted">
              I&apos;m available for select freelance projects and full-time roles. The fastest way to
              reach me is email — I read everything and usually reply within a day.
            </p>

            <div className="mt-8">
              <span className="label">Email</span>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline text-[clamp(1.05rem,2vw,1.4rem)] font-medium tracking-tight"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent-text"
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                </button>
              </div>
              <p className="mono mt-1.5 h-3 text-[8px] uppercase tracking-[0.16em] text-accent-text" aria-live="polite">
                {copied ? 'Copied to clipboard' : ''}
              </p>
            </div>

            <dl className="mt-6 border-t border-line">
              <div className="flex items-center justify-between border-b border-line py-3.5">
                <dt className="mono text-[9px] uppercase tracking-[0.16em] text-faint">Based in</dt>
                <dd className="text-[12.5px]">{PROFILE.location}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-line py-3.5">
                <dt className="mono text-[9px] uppercase tracking-[0.16em] text-faint">Local time</dt>
                <dd className="mono text-[11px] tracking-[0.06em]">{time || '—'} WAT</dd>
              </div>
              <div className="flex items-center justify-between border-b border-line py-3.5">
                <dt className="mono text-[9px] uppercase tracking-[0.16em] text-faint">Availability</dt>
                <dd className="flex items-center gap-2 text-[12.5px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Open to select work
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <span className="label">Elsewhere</span>
              <div className="mt-2 border-t border-line">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-line py-3.5"
                  >
                    <span className="flex items-center gap-3">
                      <social.icon size={14} className="text-faint transition-colors group-hover:text-accent-text" />
                      <span className="text-[13px]">{social.name}</span>
                    </span>
                    <span className="mono text-[9px] uppercase tracking-[0.12em] text-faint transition-colors group-hover:text-accent-text">
                      {social.handle} ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-8">
              {status === 'sent' ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent-text">
                    <Check size={24} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">
                    {apiConfigured ? 'Message sent.' : 'Email draft ready.'}
                  </h3>
                  <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted">
                    {apiConfigured
                      ? "Thanks for reaching out — I'll get back to you within a day."
                      : 'Your mail app should have the message filled in — hit send and it lands in my inbox.'}
                  </p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost mt-6">
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="mono text-[9px] uppercase tracking-[0.2em] text-faint">
                      Project brief
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] text-muted">
                      <span className="h-1 w-1 rounded-full bg-accent" /> Replies within 24h
                    </span>
                  </div>

                  <form onSubmit={onSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name">
                        <input
                          required
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Email">
                        <input
                          required
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </Field>
                    </div>

                    <Field label="What are we building?">
                      <textarea
                        required
                        name="message"
                        rows={6}
                        placeholder="A sentence or two about the product, the problem, and the timeline."
                        className={`${inputClass} resize-none`}
                      />
                    </Field>

                    {error ? (
                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[12px] text-red-400" role="alert">
                        {error}{' '}
                        <a href={`mailto:${PROFILE.email}`} className="underline">
                          Email me directly
                        </a>
                        .
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn btn-accent w-full disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'sending' ? (
                        <>
                          Sending <Loader2 size={15} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          {apiConfigured ? 'Send message' : 'Send via email'} <Send size={14} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[10px] leading-relaxed text-faint">
                      Prefer email? Write to{' '}
                      <a href={`mailto:${PROFILE.email}`} className="text-muted underline">
                        {PROFILE.email}
                      </a>
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
