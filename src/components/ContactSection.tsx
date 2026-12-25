import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import type { Lang, PortfolioCopy } from '../data/portfolio';
import { STATIC_LINKS } from '../data/portfolio';

interface ContactSectionProps {
  copy: PortfolioCopy;
  lang: Lang;
  onCopyText: (text: string, successMsg: string) => void;
}

export function ContactSection({ copy, lang, onCopyText }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftText, setDraftText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    onCopyText(STATIC_LINKS.email, copy.contact.copiedEmail);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    const formatted =
      lang === 'en'
        ? `Hello Amir,\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMsg}`
        : `Halo Amir,\n\nNama: ${trimmedName}\nEmail: ${trimmedEmail}\n\nPesan:\n${trimmedMsg}`;

    setDraftText(formatted);

    const subject = encodeURIComponent(
      lang === 'en' ? `Portfolio Inquiry: ${trimmedName}` : `Pesan Portofolio: ${trimmedName}`
    );
    const body = encodeURIComponent(formatted);
    window.location.href = `mailto:${STATIC_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const waFallbackHref = draftText
    ? `${STATIC_LINKS.whatsappUrl}?text=${encodeURIComponent(draftText)}`
    : STATIC_LINKS.whatsappUrl;

  return (
    <section id="contact" className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-grid">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 p-6 sm:p-10 lg:border-r border-grid flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-4">
                <span style={{ color: 'var(--pine)' }}>{copy.contact.index}</span>
                <span style={{ color: 'var(--ink-muted)' }}>/</span>
                <span style={{ color: 'var(--ink-muted)' }}>{copy.contact.eyebrow}</span>
              </div>

              <h2
                className="font-editorial text-4xl sm:text-5xl leading-[1.02] mb-4"
                style={{ color: 'var(--ink-primary)' }}
              >
                {copy.contact.title}
              </h2>

              <p className="text-sm sm:text-[0.95rem] leading-relaxed mb-5" style={{ color: 'var(--ink-secondary)' }}>
                {copy.contact.intro}
              </p>

              <p
                className="font-mono-tech text-xs leading-relaxed p-4 border border-grid"
                style={{ backgroundColor: 'var(--pine-soft)', color: 'var(--ink-primary)' }}
              >
                {copy.contact.availabilityNote}
              </p>
            </div>

            <div className="border-t border-grid">
              {/* Email Row with Copy */}
              <div className="py-4 border-b border-grid flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--pine)' }} />
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      EMAIL
                    </span>
                    <a
                      href={`mailto:${STATIC_LINKS.email}`}
                      className="text-sm font-semibold break-all hover:underline"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {STATIC_LINKS.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[11px] border border-grid hover:border-grid-strong transition-colors cursor-pointer shrink-0"
                  style={{ color: 'var(--ink-primary)', backgroundColor: 'var(--bg-surface)' }}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--pine)' }} /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copy.contact.copyBtn}</span>
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={STATIC_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 border-b border-grid flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--pine)' }} />
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      {copy.contact.whatsappLabel}
                    </span>
                    <span className="text-sm font-semibold group-hover:underline" style={{ color: 'var(--ink-primary)' }}>
                      {STATIC_LINKS.phoneDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4" style={{ color: 'var(--ink-muted)' }} />
              </a>

              {/* LinkedIn */}
              <a
                href={STATIC_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 border-b border-grid flex items-center justify-between gap-3 group"
              >
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    LINKEDIN
                  </span>
                  <span className="text-sm font-semibold group-hover:underline" style={{ color: 'var(--ink-primary)' }}>
                    linkedin.com/in/muhammadamirsyarifuddin
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
              </a>

              {/* GitHub */}
              <a
                href={STATIC_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-4 flex items-center justify-between gap-3 group"
              >
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    GITHUB
                  </span>
                  <span className="text-sm font-semibold group-hover:underline" style={{ color: 'var(--ink-primary)' }}>
                    github.com/El-Syarief
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 border-t lg:border-t-0 border-grid" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <h3 className="font-editorial text-3xl mb-2" style={{ color: 'var(--ink-primary)' }}>
              {copy.contact.formTitle}
            </h3>
            <p className="text-sm mb-7" style={{ color: 'var(--ink-muted)' }}>
              {copy.contact.formHelp}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {copy.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.contact.namePlaceholder}
                  className="w-full px-4 py-3 text-sm border border-grid-strong transition-colors focus:border-[var(--pine)] focus:outline-none"
                  style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {copy.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.contact.emailPlaceholder}
                  className="w-full px-4 py-3 text-sm border border-grid-strong transition-colors focus:border-[var(--pine)] focus:outline-none"
                  style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.contact.messagePlaceholder}
                  className="w-full px-4 py-3 text-sm border border-grid-strong transition-colors focus:border-[var(--pine)] focus:outline-none resize-y"
                  style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                style={{
                  backgroundColor: 'var(--pine)',
                  color: 'var(--pine-contrast)',
                }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{copy.contact.submitBtn}</span>
              </button>

              {draftText && (
                <div
                  className="p-4 border border-grid space-y-3"
                  style={{ backgroundColor: 'var(--pine-soft)' }}
                >
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                    {copy.contact.feedbackText}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onCopyText(draftText, copy.contact.copiedMessage)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[11px] font-semibold border border-grid-strong cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copy.contact.copyMessageBtn}</span>
                    </button>
                    <a
                      href={waFallbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[11px] font-semibold border border-grid-strong"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
                    >
                      <span>{copy.contact.whatsappFallbackBtn}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
