import type { PortfolioCopy } from '../data/portfolio';

interface CapabilitiesMatrixProps {
  copy: PortfolioCopy;
}

export function CapabilitiesMatrix({ copy }: CapabilitiesMatrixProps) {
  return (
    <section id="capabilities" className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-x border-grid">
          <div className="p-6 sm:p-10 border-b border-grid max-w-3xl">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-4">
              <span style={{ color: 'var(--pine)' }}>{copy.capabilities.index}</span>
              <span style={{ color: 'var(--ink-muted)' }}>/</span>
              <span style={{ color: 'var(--ink-muted)' }}>{copy.capabilities.eyebrow}</span>
            </div>
            <h2
              className="font-editorial text-4xl sm:text-5xl leading-[1.02] mb-3"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.capabilities.title}
            </h2>
            <p className="text-sm sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
              {copy.capabilities.intro}
            </p>
          </div>

          {/* Strict 2x2 Exposed 1px Swiss Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ backgroundColor: 'var(--bg-surface)' }}>
            {copy.capabilities.domains.map((domain, idx) => (
              <article
                key={domain.code}
                className={`p-6 sm:p-9 ${idx > 0 ? 'border-t md:border-t-0' : ''} ${
                  idx >= 2 ? 'md:border-t' : ''
                } ${idx % 2 === 1 ? 'md:border-l' : ''} border-grid`}
              >
                <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] mb-4">
                  <span style={{ color: 'var(--pine)' }} className="font-semibold">
                    [{domain.code}]
                  </span>
                  <span style={{ color: 'var(--ink-muted)' }}>{domain.level}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-2.5" style={{ color: 'var(--ink-primary)' }}>
                  {domain.title}
                </h3>

                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--ink-secondary)' }}>
                  {domain.description}
                </p>

                <ul className="flex flex-wrap gap-1.5">
                  {domain.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tech text-[11px] px-2.5 py-1 border border-grid"
                      style={{
                        backgroundColor: 'var(--bg-paper)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Language Footer Strip */}
          <div className="px-6 sm:px-10 py-4 border-t border-grid flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span className="font-mono-tech font-semibold uppercase tracking-wider" style={{ color: 'var(--pine)' }}>
              {copy.capabilities.languagesLabel}:
            </span>
            <span style={{ color: 'var(--ink-secondary)' }}>{copy.capabilities.languagesValue}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
