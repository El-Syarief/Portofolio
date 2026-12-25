import { Command, Moon, Sun } from 'lucide-react';
import type { Lang, PortfolioCopy } from '../data/portfolio';
import { useClock } from '../hooks/useClock';

interface TopSystemBarProps {
  copy: PortfolioCopy;
  lang: Lang;
  theme: 'light' | 'dark';
  onChangeLang: (lang: Lang) => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function TopSystemBar({
  copy,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onOpenPalette,
}: TopSystemBarProps) {
  const clock = useClock();

  return (
    <div
      className="border-b border-grid text-[11px] font-mono-tech tracking-wider"
      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-muted)' }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-2 shrink-0" style={{ color: 'var(--ink-primary)' }}>
            <span
              className="w-2 h-2 rounded-full inline-block animate-pulse"
              style={{ backgroundColor: 'var(--pine)' }}
              aria-hidden="true"
            />
            <span className="font-medium">{copy.systemBar.location}</span>
          </span>
          <span className="hidden sm:inline opacity-40">/</span>
          <span className="hidden sm:inline tabular-nums">{clock} WIB</span>
          <span className="hidden md:inline opacity-40">/</span>
          <span className="hidden md:inline truncate" style={{ color: 'var(--pine)' }}>
            {copy.systemBar.status}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 border border-grid hover:border-grid-strong transition-colors cursor-pointer"
            style={{ color: 'var(--ink-secondary)' }}
            aria-label={copy.systemBar.cmdHint}
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>

          <div
            className="inline-flex border border-grid"
            role="group"
            aria-label={lang === 'id' ? 'Pilihan bahasa' : 'Language selector'}
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className="px-2 py-0.5 transition-colors cursor-pointer font-semibold"
              style={{
                backgroundColor: lang === 'id' ? 'var(--pine)' : 'transparent',
                color: lang === 'id' ? 'var(--pine-contrast)' : 'var(--ink-muted)',
              }}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className="px-2 py-0.5 transition-colors cursor-pointer font-semibold border-l border-grid"
              style={{
                backgroundColor: lang === 'en' ? 'var(--pine)' : 'transparent',
                color: lang === 'en' ? 'var(--pine-contrast)' : 'var(--ink-muted)',
              }}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
            className="inline-flex items-center justify-center w-6 h-6 border border-grid hover:border-grid-strong transition-colors cursor-pointer"
            style={{ color: 'var(--ink-primary)' }}
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
