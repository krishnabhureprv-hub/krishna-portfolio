import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Zap } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/ui';

const ICON_MAP = {
  Layers,
  Database,
  Cpu,
  Zap,
};

const ACCENT_STYLES = {
  blue: {
    iconWrap: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
    eyebrow: 'text-blue-400',
    dot: 'bg-blue-500',
  },
  cyan: {
    iconWrap: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    eyebrow: 'text-cyan-400',
    dot: 'bg-cyan-500',
  },
  emerald: {
    iconWrap: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    eyebrow: 'text-emerald-400',
    dot: 'bg-emerald-500',
  },
};

export default function CapabilitiesBento() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Core Capabilities
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Full-Spectrum Engineering
          </h2>
          <p className="mt-3 text-base text-muted sm:text-[17px]">
            From pixel-disciplined interfaces down to native C/C++ memory buffers, serial hardware
            protocols, and zero-server multi-tenant cloud foundations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.icon];
            const style = ACCENT_STYLES[cap.accent];

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card glass-panel rounded-3xl p-6 sm:p-7"
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${style.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`font-mono text-[10px] font-semibold tracking-[0.18em] ${style.eyebrow}`}>
                      {cap.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink sm:text-[1.35rem]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {cap.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 pt-1">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/80 px-2.5 py-1.5 font-mono text-[11px] text-ink/90"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
