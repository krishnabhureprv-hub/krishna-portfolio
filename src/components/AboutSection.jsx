import { motion } from 'framer-motion';
import { Download, Globe, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
              About
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
            Product Taste Meets Systems Depth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Bio + metadata blocks + Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="arch-panel flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                I build resilient, zero-bloat software that holds up under real-world pressure—
                bridging crisp, token-driven interfaces with the systems engineering underneath.
                From multi-tenant ERPs, CRMs, and offline-first POS counters to Camera2 forks,
                C/C++ Dart FFI engines, and USB-Serial hardware control, I own products from first
                data model through production release.
              </p>
              <p>
                My edge starts where most app engineers stop: camera pipelines, native memory
                optimization, deterministic integer-paise financial logic, zero-trust Firestore
                security rules, and on-device AI inference running reliably on commodity hardware.
                Every architectural call is judged by one standard—will it stay fast, readable,
                and maintainable a year after launch?
              </p>
            </div>

            <div className="space-y-5 border-t border-line pt-6">
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-none border border-line-strong bg-elevated px-3.5 py-2 font-display text-xs font-semibold text-ink">
                  <MapPin className="h-3.5 w-3.5 text-accent-text" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="inline-flex items-center gap-2 rounded-none border border-line-strong bg-elevated px-3.5 py-2 font-display text-xs font-semibold text-ink">
                  <Globe className="h-3.5 w-3.5 text-emerald-text" />
                  {PERSONAL_INFO.languages.join(' • ')}
                </span>
              </div>

              <div>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-none border border-accent bg-accent px-5 py-3 font-display text-sm font-bold text-accent-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Sharp Education cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: 0.06 * idx }}
                style={{ '--card-accent': idx === 0 ? '#2563EB' : '#059669' }}
                className="arch-card flex-1 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-none"
                    style={{
                      backgroundColor: idx === 0 ? '#2563EB' : '#059669',
                      color: idx === 0 ? '#FFFFFF' : '#09090B',
                    }}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-none border border-line bg-elevated px-2.5 py-1 font-mono text-[10px] font-semibold tabular-nums text-ink">
                    {edu.period}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-1 font-display text-sm font-semibold text-accent-text">
                  {edu.institution}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {edu.detail}
                </p>
                <span className="mt-4 inline-block rounded-none border border-line-strong bg-canvas px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">
                  {edu.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
