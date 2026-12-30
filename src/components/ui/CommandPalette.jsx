import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  FileText,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../../data/portfolioData';

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNavigate,
  onNotify,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const prevFocusRef = useRef(null);

  const actions = useMemo(() => {
    const projectItems = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.title,
      meta: project.category,
      icon: ArrowUpRight,
      run: () => onNavigate(`/work/${project.slug}`),
    }));

    return [
      ...projectItems,
      {
        id: 'go-contact',
        group: 'Navigation',
        label: 'Go to Contact',
        meta: 'Send a message',
        icon: Mail,
        run: () => onNavigate('/', { hash: 'contact' }),
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        meta: PERSONAL_INFO.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PERSONAL_INFO.email);
            onNotify?.('Email copied to clipboard.');
          } catch {
            onNotify?.(PERSONAL_INFO.email);
          }
        },
      },
      {
        id: 'open-resume',
        group: 'Actions',
        label: 'Download resume (PDF)',
        meta: 'krishna_bhure_CV.pdf',
        icon: FileText,
        run: () => {
          window.open(PERSONAL_INFO.resumeUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-github',
        group: 'Links',
        label: 'Open GitHub',
        meta: 'krishnabhureprv-hub',
        icon: ArrowUpRight,
        run: () => window.open(PERSONAL_INFO.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Links',
        label: 'Open LinkedIn',
        meta: 'Krishna Bhure',
        icon: ArrowUpRight,
        run: () => window.open(PERSONAL_INFO.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'toggle-theme',
        group: 'Preferences',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        meta: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
    ];
  }, [theme, onNavigate, onNotify, onToggleTheme]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(term) ||
        item.meta.toLowerCase().includes(term) ||
        item.group.toLowerCase().includes(term)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return undefined;

    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(timer);
      document.body.style.overflow = prevOverflow;
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus();
      }
    };
  }, [open]);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const executeItem = (item) => {
    if (!item) return;
    handleClose();
    item.run();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="absolute inset-0 bg-overlay backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="floating-dialog relative z-10 w-full max-w-lg overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a project or action..."
                aria-label="Search projects and commands"
                className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="shrink-0 rounded-[6px] border border-line px-2 py-0.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-ink-muted">
                  No matching projects or actions.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-surface text-ink' : 'text-ink-secondary hover:bg-surface/60'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${isActive ? 'text-accent' : 'text-ink-muted'}`}
                          aria-hidden="true"
                        />
                        <span className="truncate text-sm font-medium">{item.label}</span>
                      </span>
                      <span className="shrink-0 truncate text-xs text-ink-muted">{item.meta}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface/60 px-4 py-2 text-[12px] text-ink-muted">
              <span>Use ↑ ↓ to navigate, Enter to select</span>
              <span className="font-mono text-[11px]">⌘K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
