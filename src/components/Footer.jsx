import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/40 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-0.5 font-mono text-sm font-semibold text-ink"
        >
          <span className="text-accent">{'<'}</span>
          <span className="px-0.5">{PERSONAL_INFO.shortName}</span>
          <span className="text-cyan">{'/>'}</span>
        </a>

        {/* Quick anchor links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              className="text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright + Scroll to top */}
        <div className="flex items-center gap-4">
          <p className="font-mono text-xs tabular-nums text-subtle">
            © {year} {PERSONAL_INFO.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-all hover:border-accent/50 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
