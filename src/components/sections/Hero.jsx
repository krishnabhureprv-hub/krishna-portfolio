import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import LeadvoraHeroDemo from '../demos/leadvora/LeadvoraHeroDemo';

export default function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      className="container-editorial pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        {/* Left: Editorial positioning (~55%) */}
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-ink-secondary">
            <span>{PERSONAL_INFO.intro}</span>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-live"
                aria-hidden="true"
              />
              {PERSONAL_INFO.availability}
            </span>
          </div>

          <h1 className="type-hero max-w-[14ch] text-ink">
            {PERSONAL_INFO.headline}
          </h1>

          <p className="type-body-lg mt-6 max-w-[44ch] text-ink-secondary">
            {PERSONAL_INFO.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/', { hash: 'work' })}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-ink px-5 py-2.5 text-[15px] font-medium text-bg transition-all duration-150 hover:opacity-90 active:scale-[0.985]"
            >
              <span>Explore my work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link group min-h-[44px] px-1 text-[15px] font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <span>View resume</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right: Interactive miniature product preview (~45%) */}
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="mb-2.5 flex items-center justify-between text-[13px] text-ink-muted">
            <span>From Leadvora — CRM workflow</span>
            <span>Try moving a lead →</span>
          </div>
          <LeadvoraHeroDemo />
        </div>
      </div>
    </section>
  );
}
