import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Command, FileDown } from 'lucide-react';
import type { Lang, PortfolioCopy } from '../data/portfolio';
import { STATIC_LINKS } from '../data/portfolio';

interface HeroProps {
  copy: PortfolioCopy;
  lang: Lang;
  onNavigate: (selector: string) => void;
  onOpenPalette: () => void;
}

export function Hero({ copy, lang, onNavigate, onOpenPalette }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  const cvHref = `${import.meta.env.BASE_URL}${lang === 'en' ? STATIC_LINKS.cvEnPath : STATIC_LINKS.cvIdPath
    }`;
  const profileImgSrc = `${import.meta.env.BASE_URL}Assets/optimized/profile.webp`;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal-line', {
        yPercent: 120,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-fade-in', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        delay: 0.25,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="border-b border-grid">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Swiss 12-Col Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-grid">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 p-6 sm:p-10 lg:p-14 flex flex-col justify-between lg:border-r border-grid">
            <div>
              <p
                className="hero-fade-in font-mono-tech text-[11px] sm:text-xs tracking-[0.12em] uppercase mb-6"
                style={{ color: 'var(--pine)' }}
              >
                {copy.hero.eyebrow}
              </p>

              <h1
                className="font-editorial flex flex-col text-[2.75rem] sm:text-[4rem] lg:text-[4.85rem] leading-[1.08] tracking-[-0.02em] mb-7"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span className="hero-line-mask">
                  <span className="hero-reveal-line block">{copy.hero.headlineLine1}</span>
                </span>
                <span className="hero-line-mask">
                  <span
                    className="hero-reveal-line block italic"
                    style={{ color: 'var(--pine)' }}
                  >
                    {copy.hero.headlineAccent}
                  </span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-reveal-line block">{copy.hero.headlineLine2}</span>
                </span>
              </h1>

              <p
                className="hero-fade-in text-base sm:text-[1.0625rem] leading-relaxed max-w-[62ch] mb-9"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {copy.hero.bio}
              </p>
            </div>

            <div className="hero-fade-in space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  href={cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-mono-tech font-semibold tracking-wide uppercase transition-colors"
                  style={{
                    backgroundColor: 'var(--pine)',
                    color: 'var(--pine-contrast)',
                  }}
                >
                  <FileDown className="w-4 h-4" />
                  <span>{copy.hero.ctaCv}</span>
                </motion.a>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  type="button"
                  onClick={() => onNavigate('#projects')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-mono-tech font-semibold tracking-wide uppercase border border-grid-strong transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span>{copy.hero.ctaProjects}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={onOpenPalette}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-3 text-xs font-mono-tech transition-colors cursor-pointer hover:underline"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <Command className="w-3.5 h-3.5" />
                  <span>{copy.hero.ctaPalette}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 border-t border-grid text-xs font-mono-tech">
                <a
                  href={STATIC_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={STATIC_LINKS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={STATIC_LINKS.driveFolderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>{lang === 'id' ? 'FOLDER SERTIFIKAT' : 'CREDENTIALS DRIVE'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Archival Portrait Column */}
          <div
            className="hero-fade-in lg:col-span-4 p-6 sm:p-8 lg:p-10 border-t lg:border-t-0 border-grid flex flex-col justify-between"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center justify-between font-mono-tech text-[11px] mb-4" style={{ color: 'var(--ink-muted)' }}>
              <span>Mierr // El-Syarief</span>
              <span>NIM 17230462</span>
            </div>

            <figure className="my-auto">
              <div className="aspect-[4/4.35] overflow-hidden border border-grid bg-[#161b26]">
                <img
                  src={profileImgSrc}
                  alt="Muhammad Amir Syarifuddin"
                  width={800}
                  height={840}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-4 mt-4 border-t border-grid">
                <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {copy.hero.portraitCaptionTitle}
                </p>
                <p className="font-mono-tech text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
                  {copy.hero.portraitCaptionSub}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Structural 4-Cell Proof Ledger */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-x border-t border-grid">
          {copy.hero.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-5 sm:p-6 transition-colors ${idx > 0 ? 'border-t sm:border-t-0' : ''
                } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${idx % 2 === 1 ? 'sm:border-l' : ''
                } ${idx > 0 ? 'lg:border-l' : ''} border-grid`}
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <dt className="font-mono-tech text-[10px] tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--ink-muted)' }}>
                {m.label}
              </dt>
              <dd className="font-editorial text-3xl sm:text-[2.1rem] leading-none mb-1.5" style={{ color: 'var(--ink-primary)' }}>
                {m.value}
              </dd>
              <p className="font-mono-tech text-[11px]" style={{ color: 'var(--pine)' }}>
                {m.note}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
