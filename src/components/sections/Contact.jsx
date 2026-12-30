import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare } from 'lucide-react';
import { CONTACT_TOPICS, PERSONAL_INFO } from '../../data/portfolioData';

export default function Contact() {
  const [selectedId, setSelectedId] = useState(CONTACT_TOPICS[0].id);
  const [customMessages, setCustomMessages] = useState({});
  const [copied, setCopied] = useState(false);

  const selectedTopic =
    CONTACT_TOPICS.find((topic) => topic.id === selectedId) ?? CONTACT_TOPICS[0];

  const messageValue =
    customMessages[selectedTopic.id] !== undefined
      ? customMessages[selectedTopic.id]
      : selectedTopic.message;

  const whatsappHref = `https://wa.me/${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(
    messageValue
  )}`;

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${encodeURIComponent(messageValue)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-spacing scroll-mt-16 border-t border-line"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Confident closing statement & prominent email */}
          <div className="lg:col-span-6">
            <h2 className="type-section max-w-[14ch] text-ink">
              Let&apos;s build something useful.
            </h2>
            <p className="type-body-lg mt-5 max-w-[40ch] text-ink-secondary">
              Have a product, an engineering challenge, or an opportunity in mind?
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="editorial-link text-[clamp(1.1rem,2vw,1.5rem)] font-medium tracking-[-0.02em] text-ink break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-line bg-elevated px-3 text-[13px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-live" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </p>

              <p className="font-mono text-[14px] tabular-nums text-ink-muted">
                {PERSONAL_INFO.phone}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-[14px]">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group text-ink-secondary hover:text-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group text-ink-secondary hover:text-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group text-ink-secondary hover:text-ink"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Quiet inquiry composer */}
          <div className="lg:col-span-6">
            <p className="mb-3 text-[13px] font-medium text-ink-muted">
              Optional — pick a topic to draft a message
            </p>

            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Inquiry topic"
            >
              {CONTACT_TOPICS.map((topic) => {
                const active = topic.id === selectedTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedId(topic.id)}
                    className={`min-h-[38px] rounded-[8px] border px-3.5 text-[13px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-bg'
                        : 'border-line bg-elevated text-ink-secondary hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message-draft" className="sr-only">
                Editable message draft
              </label>
              <textarea
                id="contact-message-draft"
                rows={4}
                value={messageValue}
                onChange={(e) =>
                  setCustomMessages((prev) => ({
                    ...prev,
                    [selectedTopic.id]: e.target.value,
                  }))
                }
                className="w-full resize-y rounded-[12px] border border-line bg-elevated px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-accent px-5 py-2.5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send email</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-line bg-elevated px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-line-strong"
              >
                <MessageSquare className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
