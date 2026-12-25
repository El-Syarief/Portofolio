import { ArrowUpRight } from 'lucide-react';
import type { PortfolioCopy } from '../data/portfolio';
import { STATIC_LINKS } from '../data/portfolio';

interface CredentialsLedgerProps {
  copy: PortfolioCopy;
}

export function CredentialsLedger({ copy }: CredentialsLedgerProps) {
  return (
    <section id="credentials" className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-x border-grid">
          <div className="p-6 sm:p-10 border-b border-grid flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-4">
                <span style={{ color: 'var(--pine)' }}>{copy.credentials.index}</span>
                <span style={{ color: 'var(--ink-muted)' }}>/</span>
                <span style={{ color: 'var(--ink-muted)' }}>{copy.credentials.eyebrow}</span>
              </div>
              <h2
                className="font-editorial text-4xl sm:text-5xl leading-[1.02] mb-3"
                style={{ color: 'var(--ink-primary)' }}
              >
                {copy.credentials.title}
              </h2>
              <p className="text-sm sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                {copy.credentials.intro}
              </p>
            </div>

            <a
              href={STATIC_LINKS.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider border border-grid-strong transition-colors self-start md:self-auto"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
            >
              <span>{copy.credentials.driveLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Horizontal Editorial Ledger */}
          <div style={{ backgroundColor: 'var(--bg-surface)' }}>
            {copy.credentials.items.map((cred, idx) => (
              <article
                key={cred.id}
                className={`p-6 sm:px-10 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start transition-colors hover:bg-[var(--bg-paper)] ${
                  idx > 0 ? 'border-t border-grid' : ''
                }`}
              >
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-1 font-mono-tech text-xs">
                  <span style={{ color: 'var(--pine)' }} className="font-semibold">
                    {cred.year}
                  </span>
                  <span style={{ color: 'var(--ink-muted)' }} className="text-[11px] tracking-wider uppercase">
                    {cred.category}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight mb-1" style={{ color: 'var(--ink-primary)' }}>
                    {cred.title}
                  </h3>
                  <p className="font-mono-tech text-xs mb-2" style={{ color: 'var(--ink-muted)' }}>
                    {cred.issuer}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {cred.detail}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2 pt-1">
                  {cred.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 font-mono-tech text-[11px] font-medium border border-grid hover:border-grid-strong transition-colors"
                      style={{ color: 'var(--ink-primary)', backgroundColor: 'var(--bg-paper)' }}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3" style={{ color: 'var(--pine)' }} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
