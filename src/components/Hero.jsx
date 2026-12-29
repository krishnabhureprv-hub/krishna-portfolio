import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Code2, Cpu, Gauge } from 'lucide-react';
import { HERO_FLOATING_BADGES, HERO_PROOF_STATS, PERSONAL_INFO } from '../data/portfolioData';
import { handleSpotlightMove, scrollToSection } from '../utils/ui';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';

const BADGE_ICON_MAP = {
  latency: Gauge,
  loc: Code2,
  'zero-server': Cpu,
};

const BADGE_ACCENT_MAP = {
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36 lg:pb-24"
    >
      {/* Ambient architectural spotlights */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 h-[560px] w-[960px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(59,130,246,0.16) 0%, rgba(6,182,212,0.08) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute -right-28 top-40 h-80 w-80 rounded-full blur-[100px]"
          style={{ background: 'rgba(16,185,129,0.09)' }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Positioning & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-500 dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PERSONAL_INFO.availability}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent sm:text-sm">
                {PERSONAL_INFO.name}
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-[3.45rem]">
                Engineering End-to-End{' '}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Web, Mobile &amp; Hardware-Connected
                </span>{' '}
                Products.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {PERSONAL_INFO.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] hover:shadow-blue-500/40"
              >
                Explore Flagship Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-surface/80 px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-accent/50 hover:bg-elevated"
              >
                Start a Conversation
                <ArrowDownRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right column: Layered 3D-tilted device composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-2xl pb-10 lg:col-span-6 lg:max-w-none lg:pb-14"
          >
            <div className="relative [perspective:1400px]">
              {/* Back layer: Desktop BrowserWindow */}
              <motion.div
                whileHover={{ rotateY: -3, rotateX: 2, y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="relative z-10 w-[94%] origin-center [transform:rotateY(-8deg)_rotateX(4deg)] sm:w-[92%]"
              >
                <BrowserWindow
                  src="/showcase/ai-erp-dashboard.png"
                  label="Architectural Intelligence ERP"
                  urlLabel="erp.architectural-intel.app"
                  accent="#3B82F6"
                  secondary="#06B6D4"
                  aspectClass="aspect-[16/10]"
                />
              </motion.div>

              {/* Front-bottom-right overlapping layer: PhoneFrame */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ rotateY: -2, scale: 1.03 }}
                className="absolute -right-1 -bottom-8 z-20 w-[33%] max-w-[178px] [transform:rotateY(-10deg)_rotateX(4deg)_rotateZ(2deg)] sm:right-0 sm:-bottom-10 sm:w-[31%]"
              >
                <PhoneFrame
                  src="/showcase/billdot-dashboard.png"
                  label="Bill Dot POS"
                  accent="#10B981"
                  secondary="#3B82F6"
                />
              </motion.div>

              {/* Floating glassmorphic metric badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -top-5 left-2 z-30 hidden items-center gap-2.5 rounded-xl px-3 py-2 sm:flex sm:left-4"
              >
                {(() => {
                  const badge = HERO_FLOATING_BADGES[0];
                  const Icon = BADGE_ICON_MAP[badge.id];
                  return (
                    <>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border ${BADGE_ACCENT_MAP[badge.accent]}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold tabular-nums text-ink">
                          {badge.label}
                        </p>
                        <p className="text-[10px] text-muted">{badge.sublabel}</p>
                      </div>
                    </>
                  );
                })()}
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="glass-panel absolute -bottom-5 left-0 z-30 flex items-center gap-2.5 rounded-xl px-3 py-2 sm:left-4"
              >
                {(() => {
                  const badge = HERO_FLOATING_BADGES[1];
                  const Icon = BADGE_ICON_MAP[badge.id];
                  return (
                    <>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border ${BADGE_ACCENT_MAP[badge.accent]}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold tabular-nums text-ink">
                          {badge.label}
                        </p>
                        <p className="text-[10px] text-muted">{badge.sublabel}</p>
                      </div>
                    </>
                  );
                })()}
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="glass-panel absolute right-2 -top-4 z-30 hidden items-center gap-2 rounded-xl px-3 py-2 md:flex"
              >
                {(() => {
                  const badge = HERO_FLOATING_BADGES[2];
                  const Icon = BADGE_ICON_MAP[badge.id];
                  return (
                    <>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border ${BADGE_ACCENT_MAP[badge.accent]}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold text-ink">{badge.label}</p>
                        <p className="text-[10px] text-muted">{badge.sublabel}</p>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Proof Strip: 4 crisp stat blocks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {HERO_PROOF_STATS.map((stat) => (
            <div
              key={stat.label}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card glass-panel rounded-2xl p-5"
            >
              <div className="relative z-10">
                <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-ink sm:text-[1.7rem]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-ink/90">{stat.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-subtle">{stat.detail}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
