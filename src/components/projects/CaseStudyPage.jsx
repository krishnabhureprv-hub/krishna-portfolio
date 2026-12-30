import { lazy, Suspense, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

const ErpAnalyticsDemo = lazy(() => import('../demos/erp/ErpAnalyticsDemo'));
const LeadvoraFullDemo = lazy(() => import('../demos/leadvora/LeadvoraFullDemo'));
const BillDotPosDemo = lazy(() => import('../demos/billdot/BillDotPosDemo'));
const SindiArchDemo = lazy(() => import('../demos/architecture/SindiArchDemo'));

function DemoLoading() {
  return (
    <div className="preview-frame flex min-h-[300px] items-center justify-center p-8 text-[14px] text-ink-muted">
      Loading interactive demo...
    </div>
  );
}

export default function CaseStudyPage({ slug, onNavigate }) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : null;
  const nextProject = project ? PROJECTS[(index + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Krishna Bhure`;
    }
    return () => {
      document.title = 'Krishna Bhure — Software Engineer (Web & Mobile)';
    };
  }, [project]);

  if (!project) {
    return (
      <section className="container-editorial py-24">
        <h1 className="type-section text-ink">Project not found.</h1>
        <p className="mt-4 text-[16px] text-ink-secondary">
          The requested case study does not exist.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/', { hash: 'work' })}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-ink px-5 py-2.5 text-[14px] font-medium text-bg"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to selected work
        </button>
      </section>
    );
  }

  return (
    <article className="container-editorial pt-10 pb-24 sm:pt-14 sm:pb-32">
      {/* Back navigation */}
      <a
        href="/#work"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/', { hash: 'work' });
        }}
        className="editorial-link group mb-10 text-[14px] text-ink-secondary hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
        <span>Back to selected work</span>
      </a>

      {/* Header / Overview */}
      <header className="max-w-3xl pb-12">
        <p className="text-[13px] text-ink-muted">
          {project.category} · <span className="font-mono tabular-nums">{project.year}</span>
        </p>
        <h1 className="type-hero mt-3 text-ink">{project.title}</h1>
        <p className="type-body-lg mt-5 max-w-[54ch] text-ink-secondary">
          {project.overview}
        </p>
      </header>

      {/* Metadata strip */}
      <dl className="grid grid-cols-1 gap-6 border-y border-line py-6 text-[14px] sm:grid-cols-3">
        <div>
          <dt className="text-ink-muted">My responsibility</dt>
          <dd className="mt-1 leading-relaxed text-ink">{project.ownership}</dd>
        </div>
        <div>
          <dt className="text-ink-muted">Core technologies</dt>
          <dd className="mt-1 leading-relaxed text-ink">{project.tech.join(', ')}</dd>
        </div>
        <div>
          <dt className="text-ink-muted">Key outcome</dt>
          <dd className="mt-1 leading-relaxed text-ink">{project.outcome}</dd>
        </div>
      </dl>

      {/* Interactive Demo */}
      <section className="py-14 lg:py-20" aria-labelledby="demo-heading">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="demo-heading" className="text-[20px] font-medium tracking-[-0.02em] text-ink">
            Interactive demonstration
          </h2>
          <p className="text-[13px] text-ink-muted">
            {project.isNdaSafe
              ? 'Conceptual, privacy-safe overview'
              : 'Reconstructed client-side demo using synthetic data'}
          </p>
        </div>

        <Suspense fallback={<DemoLoading />}>
          {project.demoType === 'erp' && <ErpAnalyticsDemo />}
          {project.demoType === 'leadvora' && <LeadvoraFullDemo />}
          {project.demoType === 'billdot' && <BillDotPosDemo />}
          {project.demoType === 'architecture' && <SindiArchDemo />}
        </Suspense>
      </section>

      {/* Editorial Narrative Sections */}
      <div className="mx-auto max-w-3xl space-y-16">
        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">The problem</h2>
          <p className="text-[16px] leading-[1.7] text-ink-secondary sm:col-span-8">
            {project.problem}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">My responsibility</h2>
          <p className="text-[16px] leading-[1.7] text-ink-secondary sm:col-span-8">
            {project.responsibility}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">
            Engineering decisions
          </h2>
          <div className="space-y-6 sm:col-span-8">
            {project.decisions.map((item) => (
              <div key={item.title}>
                <h3 className="text-[16px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.7] text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">Challenges</h2>
          <ul className="space-y-3 text-[15px] leading-[1.7] text-ink-secondary sm:col-span-8">
            {project.challenges.map((challenge) => (
              <li key={challenge} className="flex items-start gap-3">
                <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">Outcome</h2>
          <ul className="space-y-2.5 text-[15px] leading-[1.7] text-ink sm:col-span-8">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3">
                <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-live" aria-hidden="true" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-[15px] font-medium text-ink sm:col-span-4">Technology</h2>
          <p className="text-[15px] leading-[1.7] text-ink-secondary sm:col-span-8">
            {project.tech.join(' · ')}
          </p>
        </section>
      </div>

      {/* Next Project & Contextual Contact */}
      <footer className="mt-20 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-2 sm:items-end">
        {nextProject && (
          <div>
            <p className="text-[13px] text-ink-muted">Next project</p>
            <a
              href={`/work/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/work/${nextProject.slug}`);
              }}
              className="editorial-link group mt-1 text-[24px] font-medium tracking-[-0.025em] text-ink"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </div>
        )}

        <div className="sm:text-right">
          <p className="text-[14px] text-ink-secondary">
            Need help building something similar?
          </p>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', { hash: 'contact' });
            }}
            className="editorial-link group mt-1 text-[15px] font-medium text-accent"
          >
            <span>Start a conversation</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </footer>
    </article>
  );
}
