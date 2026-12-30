import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MessageSquare, Phone } from 'lucide-react';
import { PERSONAL_INFO, PROJECT_SCOPES } from '../data/portfolioData';

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.292 9.395 7.865 10.916.575.106.785-.25.785-.555 0-.273-.01-1-.015-1.963-3.199.695-3.874-1.541-3.874-1.541-.523-1.329-1.277-1.682-1.277-1.682-1.044-.713.079-.699.079-.699 1.154.081 1.761 1.185 1.761 1.185 1.026 1.758 2.692 1.25 3.347.956.104-.743.402-1.25.731-1.537-2.553-.29-5.238-1.277-5.238-5.683 0-1.255.448-2.281 1.183-3.086-.118-.29-.513-1.459.112-3.042 0 0 .965-.309 3.162 1.179A11.01 11.01 0 0 1 12 6.068c.977.004 1.961.132 2.88.387 2.195-1.488 3.158-1.179 3.158-1.179.627 1.583.232 2.752.114 3.042.737.805 1.182 1.831 1.182 3.086 0 4.417-2.689 5.389-5.251 5.674.413.355.781 1.057.781 2.131 0 1.538-.014 2.779-.014 3.156 0 .308.207.667.791.554C20.211 21.391 23.5 17.082 23.5 12 23.5 5.649 18.351.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export default function ContactSection() {
  const [selectedScopeId, setSelectedScopeId] = useState(PROJECT_SCOPES[0].id);

  const selectedScope =
    PROJECT_SCOPES.find((scope) => scope.id === selectedScopeId) ?? PROJECT_SCOPES[0];

  const whatsappHref = `https://wa.me/${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(
    selectedScope.message
  )}`;

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    selectedScope.subject
  )}&body=${encodeURIComponent(selectedScope.message)}`;

  const directCards = [
    {
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'GitHub',
      value: 'krishnabhureprv-hub',
      href: PERSONAL_INFO.githubUrl,
      icon: GithubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'Krishna Bhure',
      href: PERSONAL_INFO.linkedinUrl,
      icon: LinkedinIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48 }}
          className="arch-panel relative overflow-hidden"
        >
          <div className="h-[3px] w-full bg-accent" />

          <div className="mx-auto max-w-3xl px-6 py-10 text-center sm:px-10 sm:py-14">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-none bg-accent" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                Contact
              </p>
            </div>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Have a project in mind? Let&apos;s talk.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Pick what you need below and send me a quick message on WhatsApp or email. I&apos;ll
              reply directly.
            </p>

            {/* Simple 4 Scope Buttons */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-medium text-subtle">
                What are you looking to build?
              </p>
              <div
                className="flex flex-wrap items-center justify-center gap-2"
                role="radiogroup"
                aria-label="Select project type"
              >
                {PROJECT_SCOPES.map((scope) => {
                  const isActive = scope.id === selectedScope.id;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedScopeId(scope.id)}
                      className={`cursor-pointer rounded-none border px-4 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-accent bg-accent text-accent-ink'
                          : 'border-line-strong bg-canvas text-ink hover:border-accent'
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic preview */}
            <div className="mx-auto mt-5 max-w-xl rounded-none border border-line bg-canvas px-4 py-3 text-left text-sm leading-relaxed text-muted">
              &ldquo;{selectedScope.message}&rdquo;
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-none border border-accent bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink transition-colors hover:border-accent-hover hover:bg-accent-hover"
              >
                <MessageSquare className="h-4 w-4" />
                Message on WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={mailtoHref}
                className="group inline-flex items-center gap-2 rounded-none border border-line-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-elevated"
              >
                <Mail className="h-4 w-4 text-accent-text" />
                Send an Email
                <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Direct Contact Row */}
        <div className="mt-5 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {directCards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="group relative flex items-center justify-between gap-3 bg-surface p-4 transition-colors hover:bg-elevated"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors group-hover:bg-accent"
                  aria-hidden="true"
                />
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-line bg-elevated text-accent-text">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-subtle">{card.label}</p>
                    <p className="truncate text-sm font-semibold text-ink">{card.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
