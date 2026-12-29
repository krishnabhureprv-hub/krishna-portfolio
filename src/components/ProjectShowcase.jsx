import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { EARLIER_BUILDS, FLAGSHIP_PROJECTS } from '../data/portfolioData';
import { handleSpotlightMove, scrollToSection } from '../utils/ui';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';
import ProjectModal from './ProjectModal';
import SindiArchitectureGraphic from './SindiArchitectureGraphic';

function ProjectCardVisual({ project }) {
  if (project.id === 'ai-erp') {
    return (
      <div className="relative mx-auto w-full pb-6 pt-2 [perspective:1200px]">
        <div className="relative z-10 w-[88%] transition-transform duration-500 ease-out group-hover:[transform:translateY(-4px)_rotateY(-2deg)] sm:w-[86%]">
          <BrowserWindow
            src="/showcase/ai-erp-dashboard.png"
            label="ERP Operations Dashboard"
            urlLabel="ai-erp.app/dashboard"
            accent={project.accent.primary}
            secondary={project.accent.secondary}
            aspectClass="aspect-[16/10]"
          />
        </div>
        <div className="absolute right-0 bottom-0 z-20 w-[30%] max-w-[148px] transition-transform duration-500 ease-out group-hover:[transform:translateY(-8px)_rotateZ(1deg)] sm:right-2">
          <PhoneFrame
            src="/showcase/ai-erp-mobile.png"
            label="ERP Mobile"
            accent={project.accent.primary}
            secondary={project.accent.secondary}
          />
        </div>
      </div>
    );
  }

  if (project.id === 'leadvora') {
    return (
      <div className="relative w-full pt-1">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <BrowserWindow
            src="/showcase/leadvora-kanban.mp4"
            fallbackSrc="/showcase/leadvora-analytics.png"
            type="video"
            label="Leadvora Kanban & Analytics"
            urlLabel="leadvora.crm/pipeline"
            accent={project.accent.primary}
            secondary={project.accent.secondary}
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    );
  }

  if (project.id === 'billdot') {
    return (
      <div className="relative mx-auto flex w-full max-w-md items-center justify-center gap-3 py-2 sm:gap-5">
        <div className="w-[46%] max-w-[175px] origin-bottom [transform:rotate(-5deg)] transition-transform duration-500 ease-out group-hover:[transform:rotate(-2deg)_translateY(-6px)]">
          <PhoneFrame
            src="/showcase/billdot-billing.mp4"
            type="video"
            label="60fps Billing"
            accent={project.accent.primary}
            secondary={project.accent.secondary}
          />
        </div>
        <div className="mt-6 w-[46%] max-w-[175px] origin-bottom [transform:rotate(5deg)] transition-transform duration-500 ease-out group-hover:[transform:rotate(2deg)_translateY(-6px)]">
          <PhoneFrame
            src="/showcase/billdot-printer.png"
            label="ESC/POS Printer"
            accent={project.accent.secondary}
            secondary={project.accent.primary}
          />
        </div>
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
    <section id="projects" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Flagship Work
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            Systems Built for Production Scale
          </h2>
          <p className="mt-3 text-base text-muted sm:text-[17px]">
            End-to-end products engineered across web, mobile, native hardware, and on-device AI.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid: Full → Half/Half → Full */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isFull = project.span === 'full';
            const isSindi = project.id === 'sindicolpo';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.52, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={handleSpotlightMove}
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
                className={`spotlight-card glass-panel group cursor-pointer rounded-3xl p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-7 ${
                  isFull ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                {/* Ambient corner gradient */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent.gradient} opacity-45 transition-opacity duration-300 group-hover:opacity-75`}
                />

                <div
                  className={`relative z-10 flex h-full flex-col gap-6 ${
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
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium sm:text-[11px] ${project.accent.pill}`}
                      >
                        {project.isNdaSafe && <ShieldCheck className="h-3 w-3 shrink-0" />}
                        {project.badge}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-subtle">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-[1.7rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {project.pitch}
                    </p>

                    {/* Key metric pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.metricPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-line bg-surface/80 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-ink/90"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    {/* Action cue */}
                    <div className="mt-6 flex items-center gap-2 font-mono text-xs font-semibold text-accent">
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
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-subtle">
              Earlier Builds
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EARLIER_BUILDS.map((build) => (
              <div
                key={build.id}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div className="relative z-10 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-base font-bold text-ink">{build.title}</h4>
                    <span className="font-mono text-[10px] tabular-nums text-subtle">
                      {build.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-accent">{build.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {build.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {build.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-elevated/70 px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 shrink-0">
                  {build.liveUrl ? (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent/50 hover:bg-accent/10"
                    >
                      {build.liveLabel}
                      <ExternalLink className="h-3.5 w-3.5 text-accent" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-elevated px-3.5 py-2 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
                    >
                      <Lock className="h-3 w-3 text-emerald-400" />
                      {build.liveLabel}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Slide-over / Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
