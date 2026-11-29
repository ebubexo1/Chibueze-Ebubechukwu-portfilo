import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CornerDownLeft,
  FileText,
  Hash,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { NAV, PROFILE, PROJECTS } from '../data';

const IS_MAC =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

export default function CommandPalette({ open, onClose, onToggleTheme, onNavigate, theme }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Reset the palette the moment it opens, before paint.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery('');
      setActive(0);
    }
  }

  const items = useMemo(() => {
    const sections = NAV.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: item.label,
      hint: 'Section',
      icon: Hash,
      run: () => onNavigate(item.id),
    }));

    const projects = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.title,
      hint: `${project.kind} · ${project.year}`,
      icon: ArrowUpRight,
      run: () => window.open(project.link, '_blank', 'noopener,noreferrer'),
    }));

    const actions = [
      {
        id: 'email',
        group: 'Actions',
        label: 'Email me',
        hint: PROFILE.email,
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${PROFILE.email}`;
        },
      },
      {
        id: 'resume',
        group: 'Actions',
        label: 'View résumé',
        hint: 'Print or save as PDF',
        icon: FileText,
        run: () => navigate('/resume'),
      },
      {
        id: 'github',
        group: 'Actions',
        label: 'GitHub',
        hint: '@ebubexo1',
        icon: SiGithub,
        run: () => window.open('https://github.com/ebubexo1', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Actions',
        label: 'LinkedIn',
        hint: 'Chibueze Ebubechukwu',
        icon: SiLinkedin,
        run: () =>
          window.open(
            'https://www.linkedin.com/in/chibueze-ebubechukwu-peter-836a9739b/',
            '_blank',
            'noopener,noreferrer'
          ),
      },
      {
        id: 'theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        run: onToggleTheme,
      },
    ];

    return [...sections, ...projects, ...actions];
  }, [navigate, onNavigate, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.group}`.toLowerCase().includes(needle)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const activeId = filtered[active]?.id;

  useEffect(() => {
    if (!open || !activeId) return;
    document.getElementById(`cmd-${activeId}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeId, open]);

  const run = (item) => {
    if (!item) return;
    onClose();
    window.setTimeout(() => item.run(), 60);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => (index + 1) % Math.max(filtered.length, 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => (index - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(filtered[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="no-print fixed inset-0 z-[220] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={15} className="shrink-0 text-faint" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                placeholder="Search sections, projects, actions…"
                className="h-14 flex-1 bg-transparent text-[14px] text-cream outline-none placeholder:text-faint"
                aria-label="Search"
              />
              <button
                type="button"
                onClick={onClose}
                className="mono rounded border border-line px-1.5 py-0.5 text-[9px] text-faint transition-colors hover:text-cream"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[56vh] overflow-y-auto overscroll-contain p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-[13px] text-muted">No results for “{query}”.</p>
                  <p className="mt-1 text-[11px] text-faint">Try a project name or “contact”.</p>
                </div>
              ) : (
                filtered.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = index === active;
                  return (
                    <Fragment key={item.id}>
                      {filtered[index - 1]?.group !== item.group ? (
                        <div className="mono px-3 pb-1.5 pt-3 text-[8.5px] uppercase tracking-[0.2em] text-faint">
                          {item.group}
                        </div>
                      ) : null}
                      <button
                        type="button"
                        id={`cmd-${item.id}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => run(item)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          isActive ? 'bg-accent-soft text-cream' : 'text-muted hover:bg-ink-soft'
                        }`}
                      >
                        <Icon
                          size={14}
                          className={isActive ? 'text-accent-text' : 'text-faint'}
                        />
                        <span className="text-[13px]">{item.label}</span>
                        <span className="mono ml-auto truncate pl-4 text-[8.5px] uppercase tracking-[0.1em] text-faint">
                          {item.hint}
                        </span>
                        <CornerDownLeft
                          size={11}
                          className={`shrink-0 text-faint ${isActive ? 'opacity-100' : 'opacity-0'}`}
                        />
                      </button>
                    </Fragment>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
              <span className="mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
                ↑↓ navigate · ↵ select
              </span>
              <span className="mono flex items-center gap-1 text-[8.5px] uppercase tracking-[0.14em] text-faint">
                {IS_MAC ? '⌘' : 'Ctrl'} K to toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
