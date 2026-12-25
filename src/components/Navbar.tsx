import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Command, Menu, X } from 'lucide-react';
import type { Lang, PortfolioCopy } from '../data/portfolio';
import { STATIC_LINKS } from '../data/portfolio';

interface NavbarProps {
  copy: PortfolioCopy;
  lang: Lang;
  activeSection: string;
  onNavigate: (selector: string) => void;
  onOpenPalette: () => void;
}

export function Navbar({ copy, lang, activeSection, onNavigate, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const cvHref = `${import.meta.env.BASE_URL}${
    lang === 'en' ? STATIC_LINKS.cvEnPath : STATIC_LINKS.cvIdPath
  }`;

  const navItems = [
    { id: 'home', label: copy.nav.home },
    { id: 'experience', label: copy.nav.experience },
    { id: 'projects', label: copy.nav.projects },
    { id: 'capabilities', label: copy.nav.capabilities },
    { id: 'credentials', label: copy.nav.credentials },
    { id: 'contact', label: copy.nav.contact },
  ];

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(`#${id}`);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-grid backdrop-blur-md"
      style={{ backgroundColor: 'var(--bg-header)' }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase flex items-center gap-2 shrink-0"
          style={{ color: 'var(--ink-primary)' }}
        >
          <span>AMIR SYARIFUDDIN</span>
          <span style={{ color: 'var(--pine)' }} aria-hidden="true">
            //
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="relative py-2 text-sm font-medium transition-colors"
                style={{ color: isActive ? 'var(--ink-primary)' : 'var(--ink-muted)' }}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px]"
                    style={{ backgroundColor: 'var(--pine)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-tech font-semibold tracking-wide uppercase transition-colors"
            style={{
              backgroundColor: 'var(--pine)',
              color: 'var(--pine-contrast)',
            }}
          >
            <span>{copy.nav.downloadCv}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-grid cursor-pointer"
            style={{ color: 'var(--ink-primary)' }}
            aria-label={copy.systemBar.cmdHint}
          >
            <Command className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-grid cursor-pointer"
            style={{ color: 'var(--ink-primary)' }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-grid"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="flex items-center justify-between px-3 py-2.5 border-b border-grid text-sm font-medium"
                    style={{ color: isActive ? 'var(--pine)' : 'var(--ink-primary)' }}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      0{idx}
                    </span>
                  </a>
                );
              })}

              <a
                href={cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono-tech font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--pine)',
                  color: 'var(--pine-contrast)',
                }}
              >
                <span>{copy.hero.ctaCv}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
