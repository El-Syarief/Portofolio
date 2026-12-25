import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA, STATIC_LINKS, type Lang, type ProjectItem } from './data/portfolio';
import { useLenis } from './hooks/useLenis';
import { ScrollProgress } from './components/ScrollProgress';
import { TopSystemBar } from './components/TopSystemBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsArchive } from './components/ProjectsArchive';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { CredentialsLedger } from './components/CredentialsLedger';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'id';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const copy = PORTFOLIO_DATA[lang];
  const selectedProject: ProjectItem | null =
    copy.projects.items.find((p) => p.id === selectedProjectId) ?? null;

  const isOverlayOpen = Boolean(selectedProject) || paletteOpen;
  const { scrollToTarget } = useLenis(isOverlayOpen);

  useEffect(() => {
    document.body.style.overflow = isOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOverlayOpen]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = copy.metaTitle;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {}
  }, [lang, copy.metaTitle]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {}
  }, [theme]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Active section scrollspy
  useEffect(() => {
    const ids = ['home', 'experience', 'projects', 'capabilities', 'credentials', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleCopyText = useCallback(
    async (text: string, successMsg: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const temp = document.createElement('textarea');
          temp.value = text;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast(successMsg);
      } catch {
        showToast(copy.contact.copyFailed);
      }
    },
    [copy.contact.copyFailed, showToast]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <div className="paper-grain" aria-hidden="true" />
        <ScrollProgress />

        <a href="#main-content" className="skip-link">
          {copy.skipToContent}
        </a>

        <TopSystemBar
          copy={copy}
          lang={lang}
          theme={theme}
          onChangeLang={setLang}
          onToggleTheme={handleToggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <Navbar
          copy={copy}
          lang={lang}
          activeSection={activeSection}
          onNavigate={scrollToTarget}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content">
          <Hero
            copy={copy}
            lang={lang}
            onNavigate={scrollToTarget}
            onOpenPalette={() => setPaletteOpen(true)}
          />
          <ExperienceSection copy={copy} />
          <ProjectsArchive
            copy={copy}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
          <CapabilitiesMatrix copy={copy} />
          <CredentialsLedger copy={copy} />
          <ContactSection copy={copy} lang={lang} onCopyText={handleCopyText} />
        </main>

        <Footer copy={copy} onNavigate={scrollToTarget} />

        <CaseStudyDrawer
          project={selectedProject}
          copy={copy}
          onClose={() => setSelectedProjectId(null)}
        />

        <CommandPalette
          open={paletteOpen}
          copy={copy}
          lang={lang}
          onClose={() => setPaletteOpen(false)}
          onNavigate={scrollToTarget}
          onSelectProject={(p) => setSelectedProjectId(p.id)}
          onToggleTheme={handleToggleTheme}
          onChangeLang={setLang}
          onCopyEmail={() => handleCopyText(STATIC_LINKS.email, copy.contact.copiedEmail)}
        />

        {/* Accessible Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="fixed bottom-6 right-6 z-[130] px-4 py-2.5 font-mono-tech text-xs font-semibold shadow-lg border border-grid-strong"
              style={{
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--bg-paper)',
              }}
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
