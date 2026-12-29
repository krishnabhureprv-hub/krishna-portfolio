import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { calculateDuration, formatPeriod, handleSpotlightMove } from '../utils/ui';

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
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
            Career Track
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Engineering Experience
          </h2>
          <p className="mt-3 text-base text-muted sm:text-[17px]">
            Shipping production software across clinical hardware R&amp;D, AWS serverless products,
            and collaborative mobile engineering teams.
          </p>
        </motion.div>

        <div className="relative pl-7 sm:pl-10">
          {/* Glowing vertical accent rail */}
          <div
            className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-px sm:left-3.5"
            style={{
              background:
                'linear-gradient(180deg, #06B6D4 0%, #3B82F6 52%, rgba(59,130,246,0.12) 100%)',
              boxShadow: '0 0 12px rgba(59,130,246,0.45)',
            }}
          />

          <div className="space-y-6">
            {EXPERIENCE.map((role, idx) => {
              const isCurrent = role.endDate === null;

              return (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Timeline node */}
                  <span
                    className={`absolute -left-[1.6rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[2.1rem] ${
                      isCurrent
                        ? 'border-cyan-400 bg-canvas shadow-[0_0_14px_rgba(6,182,212,0.8)]'
                        : 'border-accent/60 bg-canvas'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCurrent ? 'bg-cyan-400' : 'bg-accent'
                      }`}
                    />
                  </span>

                  <div
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card glass-panel rounded-3xl p-6 sm:p-7"
                  >
                    <div className="relative z-10">
                      <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 font-display text-xl font-bold text-ink">
                              <Building2 className="h-4 w-4 text-accent" />
                              {role.company}
                            </span>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-500 dark:text-emerald-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                Current
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-medium text-accent sm:text-[15px]">
                            {role.position}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums text-muted">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/80 px-2.5 py-1">
                            <Calendar className="h-3 w-3 text-cyan-400" />
                            {formatPeriod(role.startDate, role.endDate)}
                          </span>
                          <span className="rounded-lg border border-line bg-elevated px-2.5 py-1 text-ink/85">
                            {calculateDuration(role.startDate, role.endDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface/60 px-2.5 py-1">
                            <MapPin className="h-3 w-3 text-subtle" />
                            {role.location}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {role.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {role.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line bg-elevated/70 px-2.5 py-1 font-mono text-[11px] text-ink/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
