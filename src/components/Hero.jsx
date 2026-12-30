import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Code2, Gauge, Smartphone } from 'lucide-react';
import { HERO_BADGES, HERO_PROOF_STATS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';

const BADGE_ICON_MAP = {
  latency: Gauge,
  loc: Code2,
  platforms: Smartphone,
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-line px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Positioning & CTAs */}
          <div className="lg:col-span-6">
            {/* Status Tag: clean Inter font, 0px border, Royal Blue square */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-none border border-line-strong bg-surface px-3.5 py-1.5 font-sans text-[13px] font-medium text-ink"
            >
              <span className="h-2 w-2 shrink-0 rounded-none bg-accent" aria-hidden="true" />
              {PERSONAL_INFO.availability}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl xl:text-[3.4rem]">
                <span className="block text-xl font-bold tracking-[-0.015em] text-accent-text sm:text-2xl">
                  {PERSONAL_INFO.name}
                </span>
                <span className="mt-3 block">{PERSONAL_INFO.headline}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {PERSONAL_INFO.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-none border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:border-accent-hover hover:bg-accent-hover"
              >
                See My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-none border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-elevated"
              >
                Get in Touch
                <ArrowDownRight className="h-4 w-4 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right column: Clean framed app preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none"
          >
            <div className="relative border border-line bg-surface p-4 pb-6 sm:p-5 sm:pb-6">
              <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
                  <span>Web &amp; Mobile Preview</span>
                </div>
                <span className="text-xs text-subtle">Built by Krishna</span>
              </div>

              <div className="relative pb-6">
                <div className="w-[92%] sm:w-[89%]">
                  <BrowserWindow
                    src="/showcase/ai-erp-dashboard.png"
                    label="Architectural Intelligence"
                    urlLabel="architectural-intelligence.app"
                    aspectClass="aspect-[16/10]"
                  />
                </div>

                <div className="absolute right-0 -bottom-2 z-20 w-[31%] max-w-[164px] sm:w-[29%]">
                  <PhoneFrame
                    src="/showcase/billdot-dashboard.png"
                    label="Bill Dot"
                  />
                </div>
              </div>

              {/* Clean bottom metric strip */}
              <div className="relative z-10 mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
                {HERO_BADGES.map((badge) => {
                  const Icon = BADGE_ICON_MAP[badge.id];
                  return (
                    <div
                      key={badge.id}
                      className="flex items-center gap-2.5 bg-canvas px-3 py-2.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-none bg-accent text-accent-ink">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold tabular-nums text-ink">
                          {badge.label}
                        </p>
                        <p className="truncate text-[11px] text-muted">{badge.sublabel}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Proof Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {HERO_PROOF_STATS.map((stat) => (
            <div
              key={stat.label}
              className="group relative bg-surface p-5 transition-colors hover:bg-elevated"
            >
              <span
                className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors group-hover:bg-accent"
                aria-hidden="true"
              />
              <p className="font-display text-2xl font-extrabold tracking-[-0.025em] tabular-nums text-ink sm:text-[1.75rem]">
                {stat.value}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-1 text-xs text-muted">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
