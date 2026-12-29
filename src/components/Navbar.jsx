import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Elevate navbar chrome on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy using IntersectionObserver
  useEffect(() => {
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (visibleMap.size === 0) {
          if (window.scrollY < 160) setActiveSection('');
          return;
        }

        // Pick the visible section with the largest intersection ratio
        let bestId = '';
        let bestRatio = -1;
        visibleMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveSection(bestId);
      },
      {
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-nav shadow-lg shadow-black/15'
            : 'border border-transparent bg-canvas/55 backdrop-blur-md'
        }`}
      >
        {/* Left: Monospace logo with accent bracket glow */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('');
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group inline-flex items-center gap-0.5 font-mono text-sm font-semibold tracking-tight text-ink sm:text-[15px]"
        >
          <span className="logo-bracket-glow text-accent">{'<'}</span>
          <span className="px-0.5 transition-colors group-hover:text-accent">
            {PERSONAL_INFO.shortName}
          </span>
          <span className="logo-bracket-glow text-cyan">{'/>'}</span>
        </a>

        {/* Center: Desktop links with scroll-spy active pill */}
        <ul className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative z-10 block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-accent/30 bg-accent/15"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme toggle, Resume CTA, Mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/80 text-muted transition-all hover:border-accent/40 hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink transition-all hover:border-accent/50 hover:bg-accent/10 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-accent" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/80 text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-nav mx-auto mt-2 max-w-7xl rounded-2xl p-3 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-accent/30 bg-accent/12 text-ink'
                          : 'text-muted hover:bg-elevated hover:text-ink'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink"
              >
                <FileText className="h-3.5 w-3.5 text-accent" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
