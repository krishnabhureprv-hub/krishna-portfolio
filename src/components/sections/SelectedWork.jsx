import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EARLIER_BUILDS, PROJECTS } from '../../data/portfolioData';

const ErpAnalyticsDemo = lazy(() => import('../demos/erp/ErpAnalyticsDemo'));
const LeadvoraFullDemo = lazy(() => import('../demos/leadvora/LeadvoraFullDemo'));
const BillDotPosDemo = lazy(() => import('../demos/billdot/BillDotPosDemo'));
const SindiArchDemo = lazy(() => import('../demos/architecture/SindiArchDemo'));

function DemoFallback() {
  return (
    <div className="preview-frame flex min-h-[300px] items-center justify-center p-8 text-[14px] text-ink-muted">
      Loading interactive demo...
    </div>
  );
}

function ProjectInteractiveDemo({ demoType }) {
  return (
    <Suspense fallback={<DemoFallback />}>
      {demoType === 'erp' && <ErpAnalyticsDemo />}
      {demoType === 'leadvora' && <LeadvoraFullDemo />}
      {demoType === 'billdot' && <BillDotPosDemo />}
      {demoType === 'architecture' && <SindiArchDemo />}
    </Suspense>
  );
}

export default function SelectedWork({ onNavigate }) {
  return (
    <section id="work" className="section-spacing scroll-mt-16 border-t border-line">
      <div className="container-editorial">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <h2 className="type-section text-ink">Selected work.</h2>
          <p className="type-body-lg mt-4 max-w-[46ch] text-ink-secondary">
            A closer look at the products I&apos;ve built and the problems behind them. Each preview
            below is interactive and runs on synthetic data.
          </p>
        </div>

        {/* Individually art-directed project stories */}
        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-32">
          {PROJECTS.map((project, index) => {
            const isFullWidth = project.id === 'leadvora' || project.id === 'sindicolpo';
            const reverseDesktop = project.id === 'billdot';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-line pt-10 lg:pt-14"
              >
                {isFullWidth ? (
                  /* Editorial stacked story for wide interactive workspaces */
                  <div className="space-y-8 lg:space-y-10">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                      <div className="lg:col-span-6">
                        <p className="text-[13px] text-ink-muted">
                          {project.category} ·{' '}
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </p>
                        <h3 className="type-project mt-2 text-ink">{project.title}</h3>
                        <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-secondary sm:text-[17px]">
                          {project.oneLiner}
                        </p>
                      </div>

                      <div className="space-y-3 lg:col-span-6">
                        <p className="text-[14px] leading-relaxed text-ink-secondary">
                          <span className="font-medium text-ink">Outcome:</span> {project.outcome}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <p className="text-[13px] text-ink-muted">{project.ownership}</p>
                          <a
                            href={`/work/${project.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/work/${project.slug}`);
                            }}
                            className="editorial-link group shrink-0 text-[14px] font-medium text-accent"
                          >
                            <span>Read case study</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                          </a>
                        </div>
                      </div>
                    </div>

                    <ProjectInteractiveDemo demoType={project.demoType} />
                  </div>
                ) : (
                  /* Asymmetrical split story (alternating left/right) */
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <div
                      className={`flex flex-col justify-between lg:col-span-5 ${
                        reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div>
                        <p className="text-[13px] text-ink-muted">
                          {project.category} ·{' '}
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </p>
                        <h3 className="type-project mt-2 text-ink">{project.title}</h3>
                        <p className="mt-3 text-[16px] leading-relaxed text-ink-secondary sm:text-[17px]">
                          {project.oneLiner}
                        </p>

                        <dl className="mt-7 space-y-4 border-t border-line pt-6 text-[14px]">
                          <div>
                            <dt className="font-medium text-ink">Role</dt>
                            <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                              {project.ownership}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-medium text-ink">Technical challenge</dt>
                            <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                              {project.challenge}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-medium text-ink">Outcome</dt>
                            <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                              {project.outcome}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-5">
                        <a
                          href={`/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/work/${project.slug}`);
                          }}
                          className="editorial-link group text-[15px] font-medium text-accent"
                        >
                          <span>Read case study</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </a>
                        <span className="text-[13px] text-ink-muted">
                          {project.tech.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <ProjectInteractiveDemo
                        demoType={project.demoType}
                        index={index}
                      />
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Quiet editorial index for Earlier Work */}
        <div className="mt-24 border-t border-line pt-10">
          <p className="mb-6 text-[14px] font-medium text-ink-muted">Earlier builds</p>
          <div className="divide-y divide-line">
            {EARLIER_BUILDS.map((build) => (
              <div
                key={build.id}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="text-[16px] font-medium text-ink">{build.title}</p>
                  <p className="font-mono text-[13px] tabular-nums text-ink-muted">
                    {build.year}
                  </p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-relaxed text-ink-secondary">
                    {build.description}
                  </p>
                  <p className="mt-1.5 text-[13px] text-ink-muted">
                    {build.tech.join(' · ')}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  {build.liveUrl ? (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link group text-[14px] font-medium text-ink"
                    >
                      <span>{build.liveLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('/', { hash: 'contact' })}
                      className="editorial-link text-[14px] font-medium text-ink-secondary hover:text-ink"
                    >
                      {build.liveLabel}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
