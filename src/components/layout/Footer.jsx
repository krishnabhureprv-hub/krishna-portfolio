import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg py-10">
      <div className="container-editorial flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', { scroll: true });
            }}
            className="font-medium text-ink"
          >
            {PERSONAL_INFO.name}
          </a>
          <span className="text-ink-muted tabular-nums">© {year}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-[14px]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', { hash: link.id });
              }}
              className="text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-line text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </footer>
  );
}
