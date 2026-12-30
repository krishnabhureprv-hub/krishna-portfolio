import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { EARLIER_BUILDS, FLAGSHIP_PROJECTS } from '../data/portfolioData';
import { scrollToSection } from '../utils/ui';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';
import ProjectModal from './ProjectModal';
import SindiArchitectureGraphic from './SindiArchitectureGraphic';

function ProjectCardVisual({ project }) {
  if (project.id === 'ai-erp') {
    return (
      <div className="relative mx-auto w-full pb-6 pt-2">
        <div className="w-[89%] sm:w-[86%]">
          <BrowserWindow
            src="/showcase/ai-erp-dashboard.png"
            label="ERP Operations Dashboard"
            urlLabel="ai-erp.app/dashboard"
            accent={project.accent.primary}
            aspectClass="aspect-[16/10]"
          />
        </div>
        <div className="absolute right-0 bottom-0 z-20 w-[30%] max-w-[148px] sm:right-1">
          <PhoneFrame
            src="/showcase/ai-erp-mobile.png"
            label="ERP Mobile"
            accent={project.accent.primary}
          />
        </div>
      </div>
    );
  }

  if (project.id === 'leadvora') {
    return (
      <div className="relative w-full pt-1">
        <BrowserWindow
          src="/showcase/leadvora-kanban.mp4"
          fallbackSrc="/showcase/leadvora-analytics.png"
          type="video"
          label="Leadvora Kanban & Analytics"
          urlLabel="leadvora.crm/pipeline"
          accent={project.accent.primary}
          aspectClass="aspect-[16/10]"
        />
      </div>
    );
  }

  if (project.id === 'billdot') {
    return (
      <div className="relative mx-auto grid w-full max-w-md grid-cols-2 items-end gap-4 pt-2">
        <PhoneFrame
          src="/showcase/billdot-billing.mp4"
          type="video"
          label="60fps Billing"
          accent={project.accent.primary}
        />
        <PhoneFrame
          src="/showcase/billdot-printer.png"
          label="ESC/POS Printer"
          accent={project.accent.primary}
          className="mb-4"
        />
      </div>
    );
  }

  if (project.id === 'sindicolpo') {
    return <SindiArchitectureGraphic compact />;
  }

  return null;
}

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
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
                Flagship Work
              </p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Systems Built for Production Scale
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            End-to-end products engineered across web, mobile, native hardware, and on-device AI.
            Each project carries its own architectural identity.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Grid: Full → Half/Half → Full */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isFull = project.span === 'full';
            const isSindi = project.id === 'sindicolpo';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                style={{ '--card-accent': project.accent.primary }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open case study for ${project.title}`}
                className={`arch-card group relative flex cursor-pointer flex-col overflow-hidden text-left outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isFull ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                {/* Solid distinct accent bar across top edge */}
                <div
                  className="h-[4px] w-full shrink-0"
                  style={{ backgroundColor: project.accent.primary }}
                />

                <div
                  className={`flex h-full flex-col gap-7 p-6 sm:p-8 ${
                    isFull && !isSindi
                      ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-10'
                      : ''
                  }`}
                >
                  {/* Copy / Details block */}
                  <div
                    className={`flex flex-col ${
                      isFull && !isSindi ? 'lg:col-span-5' : ''
                    } ${!isFull ? 'flex-1' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-none px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.06em]"
                        style={{
                          backgroundColor: project.accent.primary,
                          color: project.accent.onPrimary,
                        }}
                      >
                        {project.isNdaSafe && <ShieldCheck className="h-3.5 w-3.5 shrink-0" />}
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-subtle">
                        {String(idx + 1).padStart(2, '0')} / {project.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-mono text-[11px] text-subtle">
                      {project.badge}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {project.pitch}
                    </p>

                    {/* Key metric tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.metricPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-none border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-ink"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    {/* Action cue */}
                    <div
                      className={`mt-6 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.08em] ${project.accent.textClass}`}
                    >
                      <span>Inspect Architecture &amp; Case Study</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Visual Stage */}
                  <div
                    className={`${
                      isFull && !isSindi ? 'lg:col-span-7' : isSindi ? 'mt-2' : 'mt-auto pt-2'
                    }`}
                  >
                    <ProjectCardVisual project={project} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Compact "Earlier Builds" Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-none bg-line-strong" aria-hidden="true" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-subtle">
              Earlier Builds
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EARLIER_BUILDS.map((build) => (
              <div
                key={build.id}
                style={{ '--card-accent': 'var(--accent-primary)' }}
                className="arch-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h4 className="font-display text-base font-bold tracking-[-0.02em] text-ink">
                      {build.title}
                    </h4>
                    <span className="border border-line bg-elevated px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-subtle">
                      {build.year}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-xs font-semibold text-accent-text">
                    {build.subtitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {build.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {build.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-none border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0">
                  {build.liveUrl ? (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-none border border-line-strong bg-canvas px-3.5 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
                    >
                      {build.liveLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-none border border-line bg-elevated px-3.5 py-2 font-display text-xs font-medium text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      <Lock className="h-3 w-3 text-emerald-text" />
                      {build.liveLabel}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
