import type { PortfolioCopy } from '../data/portfolio';

interface FooterProps {
  copy: PortfolioCopy;
  onNavigate: (selector: string) => void;
}

export function Footer({ copy, onNavigate }: FooterProps) {
  return (
    <footer className="py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono-tech">
        <div className="space-y-1">
          <p style={{ color: 'var(--ink-primary)' }} className="font-semibold">
            {copy.footer.copyright}
          </p>
          <p style={{ color: 'var(--ink-muted)' }}>{copy.footer.colophon}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('#home')}
          className="px-3.5 py-2 border border-grid hover:border-grid-strong transition-colors cursor-pointer"
          style={{ color: 'var(--ink-primary)', backgroundColor: 'var(--bg-surface)' }}
        >
          {copy.footer.backToTop}
        </button>
      </div>
    </footer>
  );
}
