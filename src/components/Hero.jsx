import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Code2, Cpu, Gauge } from 'lucide-react';
import { HERO_FLOATING_BADGES, HERO_PROOF_STATS, PERSONAL_INFO } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';

const BADGE_ICON_MAP = {
  latency: Gauge,
  loc: Code2,
  'zero-server': Cpu,
};

const BADGE_SWATCH_MAP = {
  amber: 'bg-amber text-[#09090B]',
  cobalt: 'bg-cobalt text-white',
  emerald: 'bg-emerald text-[#09090B]',
};

const PROOF_TOP_BARS = [
  'group-hover:bg-accent',
  'group-hover:bg-cobalt',
  'group-hover:bg-emerald',
  'group-hover:bg-amber',
];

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
            {/* Status Badge: Plus Jakarta Sans, 13px medium, crisp 0px border, solid emerald square */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-none border border-line-strong bg-surface px-3.5 py-1.5 font-display text-[13px] font-medium tracking-[-0.005em] text-ink"
            >
              <span className="h-2 w-2 shrink-0 rounded-none bg-emerald" aria-hidden="true" />
              {PERSONAL_INFO.availability}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-accent" aria-hidden="true" />
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink sm:text-[13px]">
                  {PERSONAL_INFO.name} — {PERSONAL_INFO.role}
                </p>
              </div>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl xl:text-[3.55rem]">
                Engineering End-to-End{' '}
                <span className="text-accent-text">
                  Web, Mobile &amp; Hardware-Connected
                </span>{' '}
                Products.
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
                className="group inline-flex cursor-pointer items-center gap-2 rounded-none border border-accent bg-accent px-5 py-3 font-display text-sm font-bold text-accent-ink transition-colors hover:bg-ink hover:border-ink hover:text-canvas"
              >
                Explore Flagship Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-none border border-line-strong bg-surface px-5 py-3 font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-elevated"
              >
                Start a Conversation
                <ArrowDownRight className="h-4 w-4 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right column: Crisp architectural device composition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-2xl lg:col-span-6 lg:max-w-none"
          >
            {/* Outer architectural plate */}
            <div className="relative border border-line bg-surface p-4 pb-10 sm:p-5 sm:pb-12">
              {/* Top plate index header */}
              <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
                  <span>Production Showcase — Web + Mobile</span>
                </div>
                <span className="font-mono text-[10px] tabular-nums text-subtle">FIG. 01</span>
              </div>

              {/* Layered device stage */}
              <div className="relative pb-6">
                <div className="w-[92%] sm:w-[89%]">
                  <BrowserWindow
                    src="/showcase/ai-erp-dashboard.png"
                    label="Architectural Intelligence ERP"
                    urlLabel="erp.architectural-intel.app"
                    accent="#2563EB"
                    aspectClass="aspect-[16/10]"
                  />
                </div>

                <div className="absolute right-0 -bottom-2 z-20 w-[31%] max-w-[164px] sm:w-[29%]">
                  <PhoneFrame
                    src="/showcase/billdot-dashboard.png"
                    label="Bill Dot POS"
                    accent="#DC2626"
                  />
                </div>
              </div>

              {/* Solid crisp metric strip docked at bottom of plate */}
              <div className="relative z-10 mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
                {HERO_FLOATING_BADGES.map((badge) => {
                  const Icon = BADGE_ICON_MAP[badge.id];
                  return (
                    <div
                      key={badge.id}
                      className="flex items-center gap-2.5 bg-canvas px-3 py-2.5"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-none ${BADGE_SWATCH_MAP[badge.accent]}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[11px] font-semibold tabular-nums text-ink">
                          {badge.label}
                        </p>
                        <p className="truncate text-[10px] text-muted">{badge.sublabel}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Proof Strip: Hairline bento grid with 0px corners */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {HERO_PROOF_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="group relative bg-surface p-5 transition-colors hover:bg-elevated"
            >
              <span
                className={`absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors ${PROOF_TOP_BARS[idx]}`}
                aria-hidden="true"
              />
              <p className="font-display text-2xl font-extrabold tracking-[-0.03em] tabular-nums text-ink sm:text-[1.8rem]">
                {stat.value}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-1 font-mono text-[11px] text-subtle">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
