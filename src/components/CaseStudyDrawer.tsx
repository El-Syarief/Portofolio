import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Info, X } from 'lucide-react';
import type { PortfolioCopy, ProjectItem } from '../data/portfolio';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  copy: PortfolioCopy;
  onClose: () => void;
}

function getFrameBg(mode: ProjectItem['media'][0]['frameMode']): string {
  switch (mode) {
    case 'dark-contain':
      return '#121316';
    case 'light-contain':
      return '#ffffff';
    case 'cream-contain':
      return '#f0ece3';
    default:
      return '#1a1c1b';
  }
}

export function CaseStudyDrawer({ project, copy, onClose }: CaseStudyDrawerProps) {
  const [mediaIdx, setMediaIdx] = useState(0);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMediaIdx(0);
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-2xl h-full overflow-hidden border-l border-grid flex flex-col"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-secondary)' }}
          >
            {/* Fixed Top Header */}
            <div
              className="shrink-0 z-20 px-6 py-4 border-b border-grid flex items-center justify-between gap-4"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="flex items-center gap-2.5 font-mono-tech text-xs">
                <span style={{ color: 'var(--pine)' }} className="font-semibold">
                  ARCHIVE // {project.index}
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>{project.categoryLabel}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.projects.drawerClose}
                className="inline-flex items-center justify-center w-9 h-9 border border-grid hover:border-grid-strong transition-colors cursor-pointer"
                style={{ color: 'var(--ink-primary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={bodyScrollRef}
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain panel-scroll p-6 sm:p-8 space-y-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-xs mb-3" style={{ color: 'var(--ink-muted)' }}>
                  <span>{project.period}</span>
                  <span>·</span>
                  <span>
                    {copy.projects.drawerRole}: {project.role}
                  </span>
                </div>

                <h2
                  id="case-study-drawer-title"
                  className="font-editorial text-3xl sm:text-4xl leading-[1.08] mb-3"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {project.title}
                </h2>

                <p className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--pine)' }}>
                  {project.metric}
                </p>
              </div>

              {/* Media Frame + Optional Switcher */}
              <div>
                {project.media.length > 1 && (
                  <div className="flex gap-1.5 mb-3">
                    {project.media.map((m, idx) => {
                      const active = idx === mediaIdx;
                      return (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() => setMediaIdx(idx)}
                          className="px-3 py-1.5 font-mono-tech text-[11px] border border-grid transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--pine)' : 'var(--bg-paper)',
                            color: active ? 'var(--pine-contrast)' : 'var(--ink-secondary)',
                          }}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {(() => {
                  const currentMedia = project.media[mediaIdx] ?? project.media[0];
                  const fullSrc = `${import.meta.env.BASE_URL}${currentMedia.src}`;
                  return (
                    <div
                      className="aspect-[16/10] border border-grid overflow-hidden flex items-center justify-center"
                      style={{
                        backgroundColor: getFrameBg(currentMedia.frameMode),
                        padding: currentMedia.frameMode === 'photo' ? '0' : '12px',
                      }}
                    >
                      <img
                        src={fullSrc}
                        alt={currentMedia.alt}
                        className={`w-full h-full ${
                          currentMedia.frameMode === 'photo'
                            ? 'object-cover object-[center_22%]'
                            : 'object-contain'
                        }`}
                      />
                    </div>
                  );
                })()}
              </div>

              {/* Overview */}
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase mb-2.5" style={{ color: 'var(--ink-muted)' }}>
                  {copy.projects.drawerContext}
                </h3>
                <p className="text-sm sm:text-[0.95rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {project.context}
                </p>
              </div>

              {/* Implementation Bullets */}
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase mb-3" style={{ color: 'var(--ink-muted)' }}>
                  {copy.projects.drawerHighlights}
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="relative pl-5 text-sm sm:text-[0.94rem] leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.65em] w-2.5 h-[1.5px]"
                        style={{ backgroundColor: 'var(--pine)' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Honest Scope Note if present */}
              {project.honestNote && (
                <div
                  className="p-4 border border-grid flex items-start gap-3"
                  style={{ backgroundColor: 'var(--pine-soft)' }}
                >
                  <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--pine)' }} />
                  <div>
                    <p className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--pine)' }}>
                      {copy.projects.drawerHonestScope}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                      {project.honestNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.12em] uppercase mb-3" style={{ color: 'var(--ink-muted)' }}>
                  {copy.projects.drawerStack}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs px-2.5 py-1 border border-grid"
                      style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Fixed Bottom CTA */}
            {project.repoUrl && (
              <div
                className="shrink-0 px-6 py-4 border-t border-grid flex items-center justify-end gap-3"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: 'var(--pine)',
                    color: 'var(--pine-contrast)',
                  }}
                >
                  <span>{project.repoLabel ?? 'Open Link'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
