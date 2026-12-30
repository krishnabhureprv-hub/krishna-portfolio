import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { calculateDuration, formatPeriod } from '../utils/ui';

const ROLE_ACCENTS = [
  { hex: '#D97706', onHex: '#09090B', textClass: 'text-amber-text' },
  { hex: '#2563EB', onHex: '#FFFFFF', textClass: 'text-cobalt-text' },
  { hex: '#059669', onHex: '#09090B', textClass: 'text-emerald-text' },
];

export default function ExperienceTimeline() {
  const earliestRole = EXPERIENCE[EXPERIENCE.length - 1];
  const totalSpan = earliestRole
    ? calculateDuration(earliestRole.startDate, null)
    : '1+ yr';

  const summaryStats = [
    { label: 'Roles', value: String(EXPERIENCE.length).padStart(2, '0') },
    { label: 'Track Span', value: totalSpan },
    { label: 'Primary Hubs', value: 'Pune / Mumbai' },
    { label: 'Current Focus', value: 'Clinical R&D' },
  ];

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Half: Sticky editorial heading + summary block */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-text">
                  Experience
                </p>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
                Engineering Across Hardware, Cloud &amp; Mobile
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                Progressed from shipping cross-platform mobile screens in a team to solo-owning AWS
                serverless apps and leading clinical hardware R&amp;D pipelines end to end.
              </p>

              {/* Compact solid-bordered stat/summary block */}
              <div className="mt-8 grid grid-cols-2 gap-px border border-line-strong bg-line-strong">
                {summaryStats.map((stat) => (
                  <div key={stat.label} className="bg-surface p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 font-display text-base font-extrabold tracking-[-0.02em] tabular-nums text-ink sm:text-lg">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Compact trajectory strip */}
              <div className="mt-4 border border-line bg-surface p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  Progression Arc
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 font-display text-xs font-semibold text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-none bg-emerald" />
                    Mobile UI
                  </span>
                  <span className="text-subtle">→</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-none bg-cobalt" />
                    AWS Serverless
                  </span>
                  <span className="text-subtle">→</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-none bg-amber" />
                    Systems &amp; AI R&amp;D
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Half: Vertical Timeline with solid 1px rail & sharp square nodes */}
          <div className="relative pl-7 sm:pl-9 lg:col-span-7">
            {/* Clean solid 1px vertical rail */}
            <div
              className="pointer-events-none absolute top-2 bottom-2 left-[4px] w-px bg-line-strong"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EXPERIENCE.map((role, idx) => {
                const isCurrent = role.endDate === null;
                const roleAccent = ROLE_ACCENTS[idx] ?? ROLE_ACCENTS[0];

                return (
                  <motion.div
                    key={role.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {/* Sharp 0px square node marker aligned directly on rail */}
                    <span
                      className="absolute -left-7 top-6 h-2.5 w-2.5 rounded-none ring-4 ring-canvas sm:-left-9"
                      style={{ backgroundColor: roleAccent.hex }}
                      aria-hidden="true"
                    />

                    <article
                      style={{ '--card-accent': roleAccent.hex }}
                      className="arch-card overflow-hidden"
                    >
                      {/* Solid 3px top bar matching role accent */}
                      <div
                        className="h-[3px] w-full"
                        style={{ backgroundColor: roleAccent.hex }}
                      />

                      <div className="p-5 sm:p-6">
                        <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="inline-flex items-center gap-1.5 rounded-none px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums"
                                style={{
                                  backgroundColor: isCurrent ? roleAccent.hex : 'var(--bg-elevated)',
                                  color: isCurrent ? roleAccent.onHex : 'var(--text-primary)',
                                  border: isCurrent
                                    ? `1px solid ${roleAccent.hex}`
                                    : '1px solid var(--border-strong)',
                                }}
                              >
                                <Calendar className="h-3 w-3" />
                                {formatPeriod(role.startDate, role.endDate)}
                              </span>
                              <span className="border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] tabular-nums text-muted">
                                {calculateDuration(role.startDate, role.endDate)}
                              </span>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 border border-line-strong bg-canvas px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.06em] text-ink">
                                  <span className="h-1.5 w-1.5 rounded-none bg-emerald" />
                                  Current
                                </span>
                              )}
                            </div>

                            <h3 className="mt-3 font-display text-lg font-extrabold tracking-[-0.025em] text-ink sm:text-xl">
                              {role.position}
                            </h3>

                            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                              <span className={`inline-flex items-center gap-1.5 font-display font-bold ${roleAccent.textClass}`}>
                                <Building2 className="h-3.5 w-3.5 shrink-0" />
                                {role.company}
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-subtle">
                                <MapPin className="h-3 w-3 shrink-0" />
                                {role.location}
                              </span>
                            </div>
                          </div>

                          <span className="shrink-0 self-start border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                            {role.type}
                          </span>
                        </div>

                        <ul className="mt-4 space-y-2.5">
                          {role.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-none"
                                style={{ backgroundColor: roleAccent.hex }}
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                          {role.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-none border border-line bg-elevated px-2.5 py-1 font-mono text-[10.5px] text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
