import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { PortfolioCopy } from '../data/portfolio';

interface ExperienceSectionProps {
  copy: PortfolioCopy;
}

export function ExperienceSection({ copy }: ExperienceSectionProps) {
  const [tab, setTab] = useState<'work' | 'leadership'>('work');
  const activeItems = tab === 'work' ? copy.experience.workItems : copy.experience.leadershipItems;

  return (
    <section id="experience" className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-grid">
          {/* Left Sticky Header & Tab Switcher */}
          <div className="lg:col-span-4 p-6 sm:p-10 lg:border-r border-grid">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-4">
                <span style={{ color: 'var(--pine)' }}>{copy.experience.index}</span>
                <span style={{ color: 'var(--ink-muted)' }}>/</span>
                <span style={{ color: 'var(--ink-muted)' }}>{copy.experience.eyebrow}</span>
              </div>

              <h2
                className="font-editorial text-4xl sm:text-5xl leading-[1.02] mb-5"
                style={{ color: 'var(--ink-primary)' }}
              >
                {copy.experience.title}
              </h2>

              <p className="text-sm sm:text-[0.95rem] leading-relaxed mb-8" style={{ color: 'var(--ink-secondary)' }}>
                {copy.experience.intro}
              </p>

              {/* Interactive Tab Switcher */}
              <div
                className="flex flex-col border border-grid"
                role="tablist"
                aria-label={copy.experience.title}
              >
                {(['work', 'leadership'] as const).map((key, idx) => {
                  const isActive = tab === key;
                  const label = key === 'work' ? copy.experience.tabWork : copy.experience.tabLeadership;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTab(key)}
                      className={`relative text-left px-4 py-3.5 font-mono-tech text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                        idx > 0 ? 'border-t border-grid' : ''
                      }`}
                      style={{
                        color: isActive ? 'var(--pine-contrast)' : 'var(--ink-secondary)',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="exp-tab-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 z-0"
                          style={{ backgroundColor: 'var(--pine)' }}
                        />
                      )}
                      <span className="relative z-10 flex items-center justify-between gap-2">
                        <span>{label}</span>
                        <span aria-hidden="true">{isActive ? '->' : '+'}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Architectural Ledger */}
          <div className="lg:col-span-8 border-t lg:border-t-0 border-grid" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeItems.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`p-6 sm:p-10 ${idx > 0 ? 'border-t border-grid' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono-tech text-[11px]">
                      <span style={{ color: 'var(--pine)' }} className="font-semibold tracking-wider uppercase">
                        {item.period}
                      </span>
                      <span
                        className="px-2 py-0.5 border border-grid uppercase tracking-wider"
                        style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--bg-paper)' }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1" style={{ color: 'var(--ink-primary)' }}>
                      {item.role}
                    </h3>

                    <p className="text-sm font-medium mb-5" style={{ color: 'var(--ink-muted)' }}>
                      {item.organization} · {item.location}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {item.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="relative pl-5 text-sm sm:text-[0.94rem] leading-relaxed"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[0.65em] w-2.5 h-[1.5px]"
                            style={{ backgroundColor: 'var(--pine)' }}
                          />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-grid">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="font-mono-tech text-[11px] px-2.5 py-1 border border-grid"
                          style={{
                            color: 'var(--ink-secondary)',
                            backgroundColor: 'var(--bg-paper)',
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
