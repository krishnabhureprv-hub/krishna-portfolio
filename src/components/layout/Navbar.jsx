import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

export default function Navbar({
  theme,
  onToggleTheme,
  activeSection,
  onNavigate,
  onOpenPalette,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate('/', { hash: id });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-line bg-[var(--bg-nav-scrolled)] backdrop-blur-md'
            : 'border-b border-transparent bg-bg'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="container-editorial flex h-16 items-center justify-between gap-4"
        >
          {/* Left: Minimal personal wordmark + subtle monogram */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/', { scroll: true });
            }}
            className="group inline-flex shrink-0 items-center gap-2.5 text-ink"
          >
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-ink text-[11px] font-semibold tracking-tight text-bg transition-transform duration-150 group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              KB
            </span>
            <span className="text-[14px] font-medium tracking-[-0.015em] text-ink">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Center / Right nav links */}
          <div className="flex items-center gap-2 md:gap-6">
            <ul className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`/#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`relative rounded-[6px] px-3 py-1.5 text-[14px] transition-colors ${
                        isActive
                          ? 'font-medium text-ink'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-indicator"
                          transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                          className="absolute inset-x-3 -bottom-[1px] h-[1.5px] rounded-full bg-accent"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-9 items-center rounded-[8px] px-2.5 text-[14px] text-ink-secondary transition-colors hover:text-ink sm:inline-flex"
              >
                Resume
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                title="Command palette (Ctrl+K)"
                className="hidden h-8 items-center gap-1.5 rounded-[8px] border border-line bg-elevated px-2.5 text-[12px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink lg:inline-flex"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-[11px]">K</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
              >
                {theme === 'dark' ? (
                  <Sun className="h-[17px] w-[17px]" />
                ) : (
                  <Moon className="h-[17px] w-[17px]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-secondary transition-colors hover:bg-surface hover:text-ink md:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-bg md:hidden"
            >
              <div className="container-editorial py-4">
                <ul className="divide-y divide-line">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={`/#${link.id}`}
                          onClick={(e) => handleLinkClick(e, link.id)}
                          className={`flex min-h-[44px] items-center justify-between text-[15px] ${
                            isActive ? 'font-medium text-accent' : 'text-ink'
                          }`}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                  <li>
                    <a
                      href={PERSONAL_INFO.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between text-[15px] text-ink-secondary"
                    >
                      Resume (PDF)
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenPalette();
                      }}
                      className="flex min-h-[44px] w-full items-center justify-between text-left text-[15px] text-ink-secondary"
                    >
                      Quick jump
                      <span className="font-mono text-[12px] text-ink-muted">⌘K</span>
                    </button>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
