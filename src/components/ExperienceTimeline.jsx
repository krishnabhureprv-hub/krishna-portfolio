import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { calculateDuration, formatPeriod } from '../utils/ui';

export default function ExperienceTimeline() {
  const earliestRole = EXPERIENCE[EXPERIENCE.length - 1];
  const totalSpan = earliestRole
    ? calculateDuration(earliestRole.startDate, null)
    : '1+ yr';

  const summaryStats = [
    { label: 'Roles', value: String(EXPERIENCE.length).padStart(2, '0') },
    { label: 'Experience', value: totalSpan },
    { label: 'Locations', value: 'Pune / Mumbai' },
    { label: 'Current Focus', value: 'App & Hardware R&D' },
  ];

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Half: Sticky heading & summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  Experience
                </p>
              </div>

              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                Where I&apos;ve Worked
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                Started building mobile screens in a small team, moved on to solo-building cloud
                apps, and now lead UI, performance, and hardware work on a medical imaging app.
              </p>

              {/* Compact summary grid */}
              <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
                {summaryStats.map((stat) => (
                  <div key={stat.label} className="bg-surface p-4">
                    <p className="text-xs text-subtle">{stat.label}</p>
                    <p className="mt-1 font-display text-base font-extrabold tracking-[-0.02em] tabular-nums text-ink sm:text-lg">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Half: Vertical Timeline */}
          <div className="relative pl-7 sm:pl-9 lg:col-span-7">
            {/* Solid 1px vertical rail */}
            <div
              className="pointer-events-none absolute top-2 bottom-2 left-[4px] w-px bg-line-strong"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EXPERIENCE.map((role, idx) => {
                const isCurrent = role.endDate === null;

                return (
                  <motion.div
                    key={role.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {/* Sharp square node marker */}
                    <span
                      className={`absolute -left-7 top-6 h-2.5 w-2.5 rounded-none ring-4 ring-canvas sm:-left-9 ${
                        isCurrent ? 'bg-accent' : 'bg-line-strong'
                      }`}
                      aria-hidden="true"
                    />

                    <article className="arch-card overflow-hidden">
                      <div
                        className={`h-[3px] w-full ${isCurrent ? 'bg-accent' : 'bg-line-strong'}`}
                      />

                      <div className="p-5 sm:p-6">
                        <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-none border px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                                  isCurrent
                                    ? 'border-accent bg-accent text-accent-ink'
                                    : 'border-line-strong bg-elevated text-ink'
                                }`}
                              >
                                <Calendar className="h-3 w-3" />
                                {formatPeriod(role.startDate, role.endDate)}
                              </span>
                              <span className="border border-line bg-elevated px-2 py-0.5 text-[11px] tabular-nums text-muted">
                                {calculateDuration(role.startDate, role.endDate)}
                              </span>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1.5 border border-line-strong bg-canvas px-2 py-0.5 text-[11px] font-semibold text-ink">
                                  <span className="h-1.5 w-1.5 rounded-none bg-accent" />
                                  Current
                                </span>
                              )}
                            </div>

                            <h3 className="mt-3 font-display text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
                              {role.position}
                            </h3>

                            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-accent-text">
                                <Building2 className="h-3.5 w-3.5 shrink-0" />
                                {role.company}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-subtle">
                                <MapPin className="h-3 w-3 shrink-0" />
                                {role.location}
                              </span>
                            </div>
                          </div>

                          <span className="shrink-0 self-start border border-line bg-elevated px-2 py-0.5 text-[11px] font-medium text-subtle">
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
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-none ${
                                  isCurrent ? 'bg-accent' : 'bg-line-strong'
                                }`}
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
                              className="rounded-none border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-ink"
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
