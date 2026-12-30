import { ArrowDownToLine } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../../data/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="section-spacing scroll-mt-16 border-t border-line bg-surface/40"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading & quick facts */}
          <div className="lg:col-span-4">
            <h2 className="type-section text-ink">About.</h2>

            <dl className="mt-8 space-y-4 border-t border-line pt-6 text-[14px]">
              <div>
                <dt className="text-ink-muted">Location</dt>
                <dd className="mt-0.5 font-medium text-ink">{PERSONAL_INFO.location}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Languages</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {PERSONAL_INFO.languages.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Focus</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  Web &amp; mobile products, billing systems, Android hardware R&amp;D
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="editorial-link group min-h-[40px] text-[14px] font-medium text-accent"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right: Editorial biography + education */}
          <div className="lg:col-span-8">
            <div className="max-w-[62ch] space-y-5 text-[17px] leading-[1.7] text-ink-secondary sm:text-[18px]">
              <p className="text-ink">
                I build dependable web and mobile software meant for people who rely on it every
                working day.
              </p>
              <p>
                Whether it is a business billing tool, a sales tracking workflow, an offline shop
                counter app, or a phone connected to printers and USB hardware, I like owning the
                full path—from the first screen structure to reliable code in production.
              </p>
              <p>
                Most of my engineering decisions come down to quiet fundamentals: fast startup and
                capture times, exact integer math on bills and taxes, smooth scrolling on modest
                phones, offline saving when connectivity drops, and clean state boundaries that stay
                easy to evolve later.
              </p>
            </div>

            {/* Education as clean editorial typesetting (no decorative cards) */}
            <div className="mt-14 border-t border-line pt-8">
              <p className="mb-6 text-[13px] font-medium text-ink-muted">Education</p>
              <div className="divide-y divide-line">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <p className="font-mono text-[13px] tabular-nums text-ink-muted sm:col-span-3">
                      {edu.period}
                    </p>
                    <div className="sm:col-span-9">
                      <p className="text-[16px] font-medium text-ink">
                        {edu.degree}{' '}
                        <span className="font-normal text-ink-muted">· {edu.status}</span>
                      </p>
                      <p className="mt-0.5 text-[14px] text-ink-secondary">{edu.institution}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-ink-muted">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
