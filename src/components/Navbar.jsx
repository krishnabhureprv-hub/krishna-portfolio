import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-surface'
          : 'border-line/70 bg-canvas'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Crisp square brand mark + wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('');
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group inline-flex items-center gap-2.5 text-ink"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-none bg-accent font-display text-[11px] font-extrabold tracking-tight text-accent-ink">
            KB
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-text">
            {PERSONAL_INFO.shortName}
          </span>
        </a>

        {/* Center: Sharp 0px navigation tabs with Framer Motion layout underline */}
        <ul className="hidden items-center md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative block px-4 py-2 font-display text-[13px] font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-x-4 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme toggle, Resume CTA, Mobile menu button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-line bg-canvas text-muted transition-colors hover:border-accent hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-text" />
            ) : (
              <Moon className="h-4 w-4 text-ink" />
            )}
          </button>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-none border border-line-strong bg-surface px-3.5 font-display text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-line bg-canvas text-ink transition-colors hover:border-accent md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-line bg-surface px-4 py-4 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-line border border-line">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`flex items-center justify-between px-4 py-3 font-display text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-elevated text-ink'
                          : 'text-muted hover:bg-elevated hover:text-ink'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-none bg-accent" />}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-none bg-accent px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <FileText className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
