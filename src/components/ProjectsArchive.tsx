import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { PortfolioCopy, ProjectCategory, ProjectItem } from '../data/portfolio';

interface ProjectsArchiveProps {
  copy: PortfolioCopy;
  onSelectProject: (project: ProjectItem) => void;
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

export function ProjectsArchive({ copy, onSelectProject }: ProjectsArchiveProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [hoveredId, setHoveredId] = useState<string>(copy.projects.items[0].id);
  const previewScrollRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return copy.projects.items;
    return copy.projects.items.filter((item) => item.category === filter);
  }, [copy.projects.items, filter]);

  const activePreview = useMemo(() => {
    return filtered.find((p) => p.id === hoveredId) ?? filtered[0] ?? copy.projects.items[0];
  }, [filtered, hoveredId, copy.projects.items]);

  useEffect(() => {
    if (previewScrollRef.current) {
      previewScrollRef.current.scrollTop = 0;
    }
  }, [activePreview.id]);

  const primaryMedia = activePreview.media[0];
  const imgUrl = `${import.meta.env.BASE_URL}${primaryMedia.src}`;

  return (
    <section id="projects" className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-x border-grid">
          {/* Header & Filter Bar */}
          <div className="p-6 sm:p-10 border-b border-grid flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-4">
                <span style={{ color: 'var(--pine)' }}>{copy.projects.index}</span>
                <span style={{ color: 'var(--ink-muted)' }}>/</span>
                <span style={{ color: 'var(--ink-muted)' }}>{copy.projects.eyebrow}</span>
              </div>
              <h2
                className="font-editorial text-4xl sm:text-5xl leading-[1.02] mb-3"
                style={{ color: 'var(--ink-primary)' }}
              >
                {copy.projects.title}
              </h2>
              <p className="text-sm sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                {copy.projects.intro}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label={copy.projects.title}>
              {copy.projects.filters.map((f) => {
                const isActive = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFilter(f.id);
                      const firstMatch =
                        f.id === 'all'
                          ? copy.projects.items[0]
                          : copy.projects.items.find((p) => p.category === f.id);
                      if (firstMatch) setHoveredId(firstMatch.id);
                    }}
                    aria-pressed={isActive}
                    className="relative px-3.5 py-2 font-mono-tech text-xs font-medium border border-grid transition-colors cursor-pointer"
                    style={{
                      color: isActive ? 'var(--pine-contrast)' : 'var(--ink-secondary)',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-bg"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 z-0"
                        style={{ backgroundColor: 'var(--pine)' }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Split Archive: Left Numbered Index + Right Live Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Archive Rows */}
            <div className="lg:col-span-7 lg:border-r border-grid">
              {filtered.map((project, idx) => {
                const isSelected = activePreview.id === project.id;
                const thumbSrc = `${import.meta.env.BASE_URL}${project.media[0].src}`;
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onFocus={() => setHoveredId(project.id)}
                    className={`relative group transition-colors ${idx > 0 ? 'border-t border-grid' : ''}`}
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-surface)' : 'transparent',
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="archive-active-edge"
                        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                        aria-hidden="true"
                        className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px]"
                        style={{ backgroundColor: 'var(--pine)' }}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full text-left p-5 sm:p-7 cursor-pointer block"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span style={{ color: 'var(--pine)' }} className="font-semibold">
                            {project.index}
                          </span>
                          <span style={{ color: 'var(--ink-muted)' }}>{project.categoryLabel}</span>
                        </div>
                        <span style={{ color: 'var(--ink-muted)' }}>{project.period}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3
                          className="text-lg sm:text-xl font-bold tracking-tight transition-transform duration-200 group-hover:translate-x-1"
                          style={{ color: isSelected ? 'var(--pine)' : 'var(--ink-primary)' }}
                        >
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: isSelected ? 'var(--pine)' : 'var(--ink-muted)' }}
                        />
                      </div>

                      <p
                        className="font-mono-tech text-xs mt-2 mb-3"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {project.metric}
                      </p>

                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--ink-secondary)' }}>
                        {project.summary}
                      </p>

                      {/* Mobile Inline Preview (shown below lg) */}
                      <div
                        className="lg:hidden mb-4 aspect-[16/10] border border-grid overflow-hidden flex items-center justify-center"
                        style={{
                          backgroundColor: getFrameBg(project.media[0].frameMode),
                          padding: project.media[0].frameMode === 'photo' ? '0' : '10px',
                        }}
                      >
                        <img
                          src={thumbSrc}
                          alt={project.media[0].alt}
                          loading="lazy"
                          className={`w-full h-full ${
                            project.media[0].frameMode === 'photo'
                              ? 'object-cover object-[center_22%]'
                              : 'object-contain'
                          }`}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-tech text-[10.5px] px-2 py-0.5 border border-grid"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span
                          className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--pine)' }}
                        >
                          {copy.projects.inspectCta} -&gt;
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Right Sticky Live Preview Panel (Desktop) */}
            <div
              className="hidden lg:block lg:col-span-5"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="sticky top-16 max-h-[calc(100vh-4rem)] flex flex-col">
                <div className="shrink-0 flex items-center justify-between gap-3 font-mono-tech text-[11px] px-8 pt-6 pb-3 border-b border-grid">
                  <span style={{ color: 'var(--pine)' }} className="shrink-0">
                    {copy.projects.previewLabel} // {activePreview.index}
                  </span>
                  <span style={{ color: 'var(--ink-muted)' }} className="truncate text-right">
                    {activePreview.role}
                  </span>
                </div>

                <div
                  ref={previewScrollRef}
                  data-lenis-prevent-when-scrollable
                  tabIndex={0}
                  aria-label={`${copy.projects.previewLabel} ${activePreview.shortTitle}`}
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain panel-scroll px-8 py-5 focus:outline-none"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreview.id}
                      initial={{ opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div
                        className="aspect-[16/10] border border-grid overflow-hidden flex items-center justify-center mb-5"
                        style={{
                          backgroundColor: getFrameBg(primaryMedia.frameMode),
                          padding: primaryMedia.frameMode === 'photo' ? '0' : '12px',
                        }}
                      >
                        <img
                          src={imgUrl}
                          alt={primaryMedia.alt}
                          className={`w-full h-full ${
                            primaryMedia.frameMode === 'photo'
                              ? 'object-cover object-[center_22%]'
                              : 'object-contain'
                          }`}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-2 font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        <span>{activePreview.categoryLabel}</span>
                        {activePreview.media.length > 1 && (
                          <span className="inline-flex items-center gap-1" style={{ color: 'var(--pine)' }}>
                            <Layers className="w-3 h-3" />
                            <span>{activePreview.media.length} visuals</span>
                          </span>
                        )}
                      </div>

                      <h3
                        className="font-editorial text-3xl leading-tight mb-3"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {activePreview.shortTitle}
                      </h3>

                      <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--ink-secondary)' }}>
                        {activePreview.context}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {activePreview.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-[11px] px-2.5 py-1 border border-grid"
                            style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="shrink-0 flex flex-wrap items-center gap-2.5 px-8 py-4 border-t border-grid">
                  <button
                    type="button"
                    onClick={() => onSelectProject(activePreview)}
                    className="flex-1 min-w-[160px] px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--pine)',
                      color: 'var(--pine-contrast)',
                    }}
                  >
                    {copy.projects.inspectCta}
                  </button>

                  {activePreview.repoUrl && (
                    <a
                      href={activePreview.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 font-mono-tech text-xs border border-grid-strong transition-colors shrink-0"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>{activePreview.repoLabel ?? 'Link'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
