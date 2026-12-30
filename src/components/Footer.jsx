import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 text-ink"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-none bg-accent font-display text-[11px] font-extrabold text-accent-ink">
            KB
          </span>
          <span className="font-mono text-sm font-semibold text-ink">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Quick anchor links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              className="font-display text-xs font-medium text-muted transition-colors hover:text-accent-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright + Scroll to top */}
        <div className="flex items-center gap-4">
          <p className="font-mono text-xs tabular-nums text-subtle">
            © {year} {PERSONAL_INFO.shortName}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-line-strong bg-canvas text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
