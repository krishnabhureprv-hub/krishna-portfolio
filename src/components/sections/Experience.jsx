import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import { calculateDuration, formatPeriod } from '../../utils/ui';

export default function Experience() {
  const [expandedId, setExpandedId] = useState(EXPERIENCE[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="section-spacing scroll-mt-16 border-t border-line"
    >
      <div className="container-editorial">
        <div className="max-w-2xl">
          <h2 className="type-section text-ink">Experience.</h2>
          <p className="type-body-lg mt-4 max-w-[46ch] text-ink-secondary">
            From building responsive app screens inside a small team to leading UI, performance, and
            hardware R&amp;D on a clinical imaging product.
          </p>
        </div>

        {/* Clean editorial horizontal-divider list */}
        <div className="mt-14 divide-y divide-line border-y border-line">
          {EXPERIENCE.map((role) => {
            const isExpanded = expandedId === role.id;
            const period = formatPeriod(role.startDate, role.endDate);
            const duration = calculateDuration(role.startDate, role.endDate);

            return (
              <div key={role.id} className="py-7 sm:py-8">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : role.id)}
                  className="group grid w-full grid-cols-1 gap-3 text-left md:grid-cols-12 md:items-start md:gap-8"
                >
                  {/* Left: Company & period */}
                  <div className="md:col-span-4">
                    <p className="text-[16px] font-medium text-ink">
                      {role.company}
                    </p>
                    <p className="mt-1 font-mono text-[13px] tabular-nums text-ink-muted">
                      {period} · {duration}
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-muted">
                      {role.location} · {role.type}
                    </p>
                  </div>

                  {/* Center: Role & summary */}
                  <div className="md:col-span-7">
                    <p className="text-[18px] font-medium tracking-[-0.015em] text-ink">
                      {role.position}
                    </p>
                    <p className="mt-1.5 max-w-[58ch] text-[15px] leading-relaxed text-ink-secondary">
                      {role.summary}
                    </p>
                  </div>

                  {/* Right: Expand affordance */}
                  <div className="flex items-center md:col-span-1 md:justify-end">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-line text-ink-secondary transition-colors group-hover:border-line-strong group-hover:text-ink"
                      aria-hidden="true"
                    >
                      {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-12 md:gap-8">
                        <div className="hidden md:col-span-4 md:block" />
                        <div className="space-y-5 md:col-span-7">
                          <ul className="space-y-2.5 text-[15px] leading-relaxed text-ink-secondary">
                            {role.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <span
                                  className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="grid grid-cols-1 gap-4 border-t border-line/70 pt-4 text-[13px] sm:grid-cols-2">
                            <div>
                              <span className="font-medium text-ink">Shipped</span>
                              <p className="mt-0.5 text-ink-secondary">
                                {role.productsShipped.join(', ')}
                              </p>
                            </div>
                            <div>
                              <span className="font-medium text-ink">Technologies</span>
                              <p className="mt-0.5 text-ink-secondary">
                                {role.technologies.join(' · ')}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
