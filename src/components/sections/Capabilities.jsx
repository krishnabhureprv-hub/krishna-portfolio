import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CAPABILITIES, PROJECTS } from '../../data/portfolioData';

function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}

export default function Capabilities({ onNavigate }) {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(CAPABILITIES[0].id);

  const activeCap = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  const renderDetail = (cap) => (
    <div className="space-y-6">
      <p className="max-w-[56ch] text-[17px] leading-relaxed text-ink">
        {cap.summary}
      </p>

      <ul className="space-y-2.5 text-[15px] leading-relaxed text-ink-secondary">
        {cap.whatIBuild.map((line) => (
          <li key={line} className="flex items-start gap-3">
            <span
              className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
        <div>
          <p className="text-[12px] font-medium text-ink-muted">Tools &amp; stack</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
            {cap.technologies.join(' · ')}
          </p>
        </div>

        <div>
          <p className="text-[12px] font-medium text-ink-muted">Related work</p>
          <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-2">
            {cap.relatedProjectSlugs.map((slug) => {
              const project = getProjectBySlug(slug);
              if (!project) return null;
              return (
                <a
                  key={slug}
                  href={`/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/work/${project.slug}`);
                  }}
                  className="editorial-link group text-[14px] font-medium text-accent"
                >
                  <span>{project.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="capabilities"
      className="section-spacing border-t border-line bg-surface/40"
    >
      <div className="container-editorial">
        <div className="max-w-2xl">
          <h2 className="type-section text-ink">Capabilities.</h2>
          <p className="type-body-lg mt-4 max-w-[46ch] text-ink-secondary">
            What I regularly take from early product decisions through shipping code.
          </p>
        </div>

        {/* Desktop interactive explorer */}
        <div className="mt-14 hidden grid-cols-12 gap-12 border-t border-line pt-10 lg:grid">
          <div className="col-span-5" role="tablist" aria-label="Capabilities">
            <div className="divide-y divide-line">
              {CAPABILITIES.map((cap) => {
                const active = cap.id === activeId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(cap.id)}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${
                      active ? 'text-ink' : 'text-ink-muted hover:text-ink-secondary'
                    }`}
                  >
                    <span className="text-[19px] font-medium tracking-[-0.02em]">
                      {cap.title}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all duration-150 ${
                        active ? 'translate-x-0 text-accent opacity-100' : '-translate-x-1 opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-7 pt-4" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCap.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderDetail(activeCap)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile accessible accordion */}
        <div className="mt-10 divide-y divide-line border-y border-line lg:hidden">
          {CAPABILITIES.map((cap) => {
            const isOpen = mobileOpenId === cap.id;
            return (
              <div key={cap.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenId(isOpen ? null : cap.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className={`text-[17px] font-medium ${isOpen ? 'text-ink' : 'text-ink-secondary'}`}>
                    {cap.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-ink' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6">{renderDetail(cap)}</div>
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
