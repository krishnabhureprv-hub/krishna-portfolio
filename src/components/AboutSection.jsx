import { motion } from 'framer-motion';
import { Download, Globe, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-b border-line px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              About
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.6rem]">
            How I Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Plain human bio + Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="arch-panel flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                I build clean, dependable web and mobile apps designed for people who use them all
                day. Whether it is a business billing tool, a sales tracking dashboard, an offline
                shop app, or a phone app connected to printers and USB hardware, I handle the work
                from the first screen to launch.
              </p>
              <p>
                I care about both how an app looks and how it runs underneath—fast startup times,
                accurate math on bills and taxes, smooth scrolling on budget phones, offline saving
                when internet drops, and code that stays easy to update later.
              </p>
            </div>

            <div className="space-y-5 border-t border-line pt-6">
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-none border border-line-strong bg-elevated px-3.5 py-2 text-xs font-semibold text-ink">
                  <MapPin className="h-3.5 w-3.5 text-accent-text" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="inline-flex items-center gap-2 rounded-none border border-line-strong bg-elevated px-3.5 py-2 text-xs font-semibold text-ink">
                  <Globe className="h-3.5 w-3.5 text-accent-text" />
                  {PERSONAL_INFO.languages.join(' • ')}
                </span>
              </div>

              <div>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-none border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:border-accent-hover hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Education cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: 0.06 * idx }}
                className="arch-card flex-1 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-none bg-accent text-accent-ink">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-none border border-line bg-elevated px-2.5 py-1 text-xs font-medium tabular-nums text-ink">
                    {edu.period}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-accent-text">
                  {edu.institution}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {edu.detail}
                </p>
                <span className="mt-4 inline-block rounded-none border border-line-strong bg-canvas px-2 py-0.5 text-[11px] font-medium text-subtle">
                  {edu.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
