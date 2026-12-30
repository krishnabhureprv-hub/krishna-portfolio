import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Film,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BrowserWindow, PhoneFrame } from './DeviceMockup';
import SindiArchitectureGraphic from './SindiArchitectureGraphic';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && <ProjectModalDialog key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>
  );
}

function ProjectModalDialog({ project, onClose }) {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const mediaList = project.media ?? [];
  const activeMedia = mediaList[activeMediaIndex] ?? null;
  const isMobileShot = activeMedia
    ? /mobile|billing|dashboard|printer|qr/i.test(activeMedia.src) &&
      project.id === 'billdot'
    : false;
  const isErpMobile = activeMedia && /ai-erp-mobile/i.test(activeMedia.src);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
    >
      {/* Solid flat scrim — zero blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80"
      />

      {/* Sharp 0px Modal container */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-none border border-line-strong bg-surface"
      >
        {/* Solid project accent bar */}
        <div
          className="h-[4px] w-full shrink-0"
          style={{ backgroundColor: project.accent.primary }}
        />

        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-none px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em]"
                style={{
                  backgroundColor: project.accent.primary,
                  color: project.accent.onPrimary,
                }}
              >
                {project.isNdaSafe && <ShieldCheck className="h-3.5 w-3.5" />}
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-subtle">{project.badge}</span>
            </div>
            <h3
              id={`modal-title-${project.id}`}
              className="mt-2.5 font-display text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-none border border-line-strong bg-canvas text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
          {/* Summary stats hairline grid */}
          <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {project.summaryStats.map((stat) => (
              <div key={stat.label} className="bg-elevated p-4">
                <p className="font-mono text-base font-bold tabular-nums text-ink sm:text-lg">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Media Gallery OR NDA-Safe Architecture Graphic */}
          <div>
            <div className="mb-3 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-subtle">
              <Layers className="h-3.5 w-3.5" style={{ color: project.accent.primary }} />
              {project.isNdaSafe
                ? 'Architecture & Performance Schematic'
                : 'Interactive Media Gallery'}
            </div>

            {project.isNdaSafe ? (
              <SindiArchitectureGraphic />
            ) : (
              activeMedia && (
                <div className="space-y-3">
                  {/* Sharp tab bar */}
                  <div className="flex flex-wrap gap-2">
                    {mediaList.map((item, idx) => {
                      const isActive = idx === activeMediaIndex;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setActiveMediaIndex(idx)}
                          style={
                            isActive
                              ? {
                                  backgroundColor: project.accent.primary,
                                  borderColor: project.accent.primary,
                                  color: project.accent.onPrimary,
                                }
                              : undefined
                          }
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-none border px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                            isActive
                              ? ''
                              : 'border-line bg-elevated text-muted hover:border-line-strong hover:text-ink'
                          }`}
                        >
                          {item.type === 'video' ? (
                            <Film className="h-3.5 w-3.5" />
                          ) : (
                            <ImageIcon className="h-3.5 w-3.5" />
                          )}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Stage */}
                  <div className="flex flex-col items-center justify-center rounded-none border border-line bg-canvas p-4 sm:p-6">
                    {isMobileShot || isErpMobile ? (
                      <PhoneFrame
                        src={activeMedia.src}
                        type={activeMedia.type}
                        label={activeMedia.label}
                        accent={project.accent.primary}
                        className="w-full max-w-[230px]"
                      />
                    ) : (
                      <BrowserWindow
                        src={activeMedia.src}
                        type={activeMedia.type}
                        label={activeMedia.label}
                        urlLabel={`${project.id}.showcase.local`}
                        accent={project.accent.primary}
                        className="w-full max-w-3xl"
                        aspectClass="aspect-[16/9]"
                      />
                    )}
                    <p className="mt-3 max-w-xl text-center text-xs text-muted sm:text-sm">
                      {activeMedia.caption}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Problem / Solution hairline grid */}
          <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-elevated p-5">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-amber-text">
                The Problem
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.problem}
              </p>
            </div>
            <div className="bg-elevated p-5">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-text">
                The Architecture
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-subtle">
              Engineering Deep-Dive
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {project.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-none border border-line bg-canvas p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent.primary }}
                    />
                    <div>
                      <h4 className="font-display text-sm font-bold tracking-[-0.015em] text-ink">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="border-t border-line pt-5">
            <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-subtle">
              Stack &amp; Systems Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-none border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
