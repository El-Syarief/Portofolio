import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, FileDown, Languages, Search, SunMoon, Terminal } from 'lucide-react';
import type { Lang, PortfolioCopy, ProjectItem } from '../data/portfolio';
import { STATIC_LINKS } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  copy: PortfolioCopy;
  lang: Lang;
  onClose: () => void;
  onNavigate: (selector: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleTheme: () => void;
  onChangeLang: (lang: Lang) => void;
  onCopyEmail: () => void;
}

interface CommandEntry {
  id: string;
  group: 'nav' | 'projects' | 'actions';
  label: string;
  meta: string;
  run: () => void;
}

export function CommandPalette({
  open,
  copy,
  lang,
  onClose,
  onNavigate,
  onSelectProject,
  onToggleTheme,
  onChangeLang,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entries = useMemo<CommandEntry[]>(() => {
    const baseUrl = import.meta.env.BASE_URL;
    const navEntries: CommandEntry[] = [
      { id: 'nav-home', group: 'nav', label: copy.nav.home, meta: '#home', run: () => onNavigate('#home') },
      { id: 'nav-exp', group: 'nav', label: copy.nav.experience, meta: '#experience', run: () => onNavigate('#experience') },
      { id: 'nav-proj', group: 'nav', label: copy.nav.projects, meta: '#projects', run: () => onNavigate('#projects') },
      { id: 'nav-cap', group: 'nav', label: copy.nav.capabilities, meta: '#capabilities', run: () => onNavigate('#capabilities') },
      { id: 'nav-cred', group: 'nav', label: copy.nav.credentials, meta: '#credentials', run: () => onNavigate('#credentials') },
      { id: 'nav-contact', group: 'nav', label: copy.nav.contact, meta: '#contact', run: () => onNavigate('#contact') },
    ];

    const projectEntries: CommandEntry[] = copy.projects.items.map((p) => ({
      id: `proj-${p.id}`,
      group: 'projects',
      label: p.title,
      meta: p.categoryLabel,
      run: () => onSelectProject(p),
    }));

    const actionEntries: CommandEntry[] = [
      {
        id: 'act-theme',
        group: 'actions',
        label: copy.palette.actionToggleTheme,
        meta: 'THEME',
        run: onToggleTheme,
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: copy.palette.actionSwitchLang,
        meta: lang === 'id' ? 'EN' : 'ID',
        run: () => onChangeLang(lang === 'id' ? 'en' : 'id'),
      },
      {
        id: 'act-copy-email',
        group: 'actions',
        label: copy.palette.actionCopyEmail,
        meta: 'COPY',
        run: onCopyEmail,
      },
      {
        id: 'act-cv-id',
        group: 'actions',
        label: copy.palette.actionDownloadCvId,
        meta: 'PDF ID',
        run: () => window.open(`${baseUrl}${STATIC_LINKS.cvIdPath}`, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-cv-en',
        group: 'actions',
        label: copy.palette.actionDownloadCvEn,
        meta: 'PDF EN',
        run: () => window.open(`${baseUrl}${STATIC_LINKS.cvEnPath}`, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectEntries, ...actionEntries, ...navEntries];
  }, [copy, lang, onNavigate, onSelectProject, onToggleTheme, onChangeLang, onCopyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) => e.label.toLowerCase().includes(q) || e.meta.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const groups: { key: CommandEntry['group']; title: string }[] = [
    { key: 'projects', title: copy.palette.groupProjects },
    { key: 'actions', title: copy.palette.groupActions },
    { key: 'nav', title: copy.palette.groupNav },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label={copy.systemBar.cmdHint}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="relative z-10 w-full max-w-xl border border-grid-strong shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-grid">
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--pine)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.palette.placeholder}
                className="flex-1 bg-transparent text-sm focus:outline-none"
                style={{ color: 'var(--ink-primary)' }}
              />
              <span className="font-mono-tech text-[10px] px-1.5 py-0.5 border border-grid" style={{ color: 'var(--ink-muted)' }}>
                {copy.palette.closeHint}
              </span>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[58vh] overflow-y-auto overscroll-contain panel-scroll p-2"
            >
              {filtered.length === 0 ? (
                <p className="p-6 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
                  {copy.palette.empty}
                </p>
              ) : (
                groups.map((grp) => {
                  const items = filtered.filter((e) => e.group === grp.key);
                  if (items.length === 0) return null;
                  return (
                    <div key={grp.key} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                        {grp.title}
                      </p>
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            item.run();
                          }}
                          className="w-full px-3 py-2.5 flex items-center justify-between gap-3 text-left text-sm transition-colors hover:bg-[var(--pine-soft)] cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {item.id === 'act-theme' ? (
                              <SunMoon className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--pine)' }} />
                            ) : item.id === 'act-lang' ? (
                              <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--pine)' }} />
                            ) : item.id === 'act-copy-email' ? (
                              <Copy className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--pine)' }} />
                            ) : item.id.startsWith('act-cv') ? (
                              <FileDown className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--pine)' }} />
                            ) : item.group === 'projects' ? (
                              <Terminal className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--pine)' }} />
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                            )}
                            <span className="truncate font-medium" style={{ color: 'var(--ink-primary)' }}>
                              {item.label}
                            </span>
                          </span>
                          <span className="font-mono-tech text-[10.5px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
                            {item.meta}
                          </span>
                        </button>
                      ))}
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
