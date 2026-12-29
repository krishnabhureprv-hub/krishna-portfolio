import { motion } from 'framer-motion';
import { Download, Globe, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/ui';

export default function AboutSection() {
  return (
    <section
      id="about"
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
            About
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Product Taste Meets Systems Depth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Bio + pills + Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleSpotlightMove}
            className="spotlight-card glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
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

              <div className="space-y-5">
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-xs text-ink/90">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-xs text-ink/90">
                    <Globe className="h-3.5 w-3.5 text-emerald-400" />
                    {PERSONAL_INFO.languages.join(', ')}
                  </span>
                </div>

                <div>
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] hover:shadow-blue-500/35"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Education cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: 0.08 * idx }}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card glass-panel flex-1 rounded-3xl p-6"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[10px] tabular-nums text-muted">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{edu.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{edu.institution}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {edu.detail}
                  </p>
                  <span className="mt-4 inline-block rounded-md border border-line bg-elevated/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                    {edu.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
