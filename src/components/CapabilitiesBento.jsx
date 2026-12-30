import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Zap } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

const ICON_MAP = {
  Layers,
  Database,
  Cpu,
  Zap,
};

const ACCENT_STYLES = {
  cobalt: {
    hex: '#2563EB',
    onHex: '#FFFFFF',
    eyebrow: 'text-cobalt-text',
    square: 'bg-cobalt',
  },
  emerald: {
    hex: '#059669',
    onHex: '#09090B',
    eyebrow: 'text-emerald-text',
    square: 'bg-emerald',
  },
  amber: {
    hex: '#D97706',
    onHex: '#09090B',
    eyebrow: 'text-amber-text',
    square: 'bg-amber',
  },
  crimson: {
    hex: '#DC2626',
    onHex: '#FFFFFF',
    eyebrow: 'text-crimson-text',
    square: 'bg-crimson',
  },
};

export default function CapabilitiesBento() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
                Core Capabilities
              </p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Full-Spectrum Engineering
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            From pixel-disciplined interfaces down to native C/C++ memory buffers, serial hardware
            protocols, and zero-server multi-tenant cloud foundations.
          </p>
        </motion.div>

        {/* Hairline 2×2 architectural bento grid */}
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.icon];
            const style = ACCENT_STYLES[cap.accent] ?? ACCENT_STYLES.cobalt;

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col bg-surface p-6 transition-colors hover:bg-elevated sm:p-8"
              >
                {/* Top solid color accent stripe on card edge */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: style.hex }}
                />

                <div className="flex items-start justify-between gap-4 pt-1">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-none"
                    style={{ backgroundColor: style.hex, color: style.onHex }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={`font-mono text-[10px] font-bold tracking-[0.18em] ${style.eyebrow}`}>
                    {cap.eyebrow}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.025em] text-ink sm:text-[1.4rem]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 pt-1">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 rounded-none border border-line bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-ink"
                    >
                      <span className={`h-1.5 w-1.5 rounded-none ${style.square}`} aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
