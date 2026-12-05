import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { UI_TEXT } from '../../data/i18n';
import { CONTACT_LINKS, PROFILE_DATA } from '../../data/profile';
import { buildAppHref } from '../../hooks/usePortfolioRoute';
import type { NavRoute } from '../../types/portfolio';

export interface NavbarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
}

interface NavItemConfig {
  route: NavRoute;
  label: string;
  href: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const t = UI_TEXT[lang];

  const [isScrolled, setIsScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 12 : false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItemConfig[] = [
    { route: 'accueil', label: t.nav.home, href: buildAppHref('') },
    { route: 'projets', label: t.nav.projects, href: buildAppHref('projets') },
    {
      route: 'competences',
      label: t.nav.competences,
      href: buildAppHref('competences'),
    },
    { route: 'contact', label: t.nav.contact, href: buildAppHref('contact') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    route: NavRoute
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const isLight = theme === 'light';

  return (
    <>
      <header
        className={`nav ${isScrolled || mobileMenuOpen ? 'pill' : ''}`}
        role="banner"
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-2 px-3 sm:px-6">
          {/* Gauche : Monogramme géométrique DY + Identité */}
          <a
            href={buildAppHref('')}
            onClick={(e) => handleLinkClick(e, 'accueil')}
            aria-label={t.nav.backHomeAria}
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 text-left transition-opacity hover:opacity-90 sm:gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors group-hover:border-[#e2c08a]/60">
              <svg
                width="22"
                height="22"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Cadre octogonal subtil */}
                <path
                  d="M8.5 3.5H19.5L24.5 8.5V19.5L19.5 24.5H8.5L3.5 19.5V8.5L8.5 3.5Z"
                  stroke={isLight ? 'rgba(28,21,16,0.22)' : 'rgba(255,255,255,0.22)'}
                  strokeWidth="1.2"
                />
                {/* D géométrique */}
                <path
                  d="M7.5 8.5H11.5C13.8 8.5 15.2 10.1 15.2 14C15.2 17.9 13.8 19.5 11.5 19.5H7.5V8.5Z"
                  stroke={isLight ? '#1c1510' : '#FFFFFF'}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Y géométrique ambre */}
                <path
                  d="M15.8 8.5L18.8 14L21.8 8.5M18.8 14V19.5"
                  stroke={isLight ? '#9a4b14' : '#e2c08a'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-medium tracking-tight text-white sm:text-[15px]">
                {PROFILE_DATA.fullName}
              </span>
              <span className="hidden text-[11px] uppercase tracking-[0.16em] text-[#bcb6ad] sm:block">
                BUT 3 GEII · Naval Group
              </span>
            </span>
          </a>

          {/* Centre Desktop (>= 1040px) : 4 rubriques avec pilule active animée */}
          <nav
            aria-label={t.nav.mainNavAria}
            className="hidden min-[1040px]:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
          >
            {navItems.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'nav-pill-active-text'
                      : 'text-[#bcb6ad] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="nav-pill-active-bg absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Droite : Langue FR/EN + Thème Sombre/Clair + CV (PDF) + Burger */}
          <div className="flex items-center gap-2">
            {/* Sélecteur FR | EN */}
            <div
              role="group"
              aria-label={t.nav.langSwitchAria}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-[11px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  lang === 'fr'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  lang === 'en'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Bascule Thème Sombre / Clair */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? t.nav.toDarkLabel : t.nav.toLightLabel}
              title={isLight ? t.nav.toDarkLabel : t.nav.toLightLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition-colors hover:border-[#e2c08a] hover:text-[#e2c08a]"
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-[#e2c08a]" aria-hidden="true" />
              )}
            </button>

            <a
              href={CONTACT_LINKS.cvUrl}
              download={CONTACT_LINKS.cvDownloadName}
              className="btn-pill hidden px-4 py-2 text-xs sm:inline-flex sm:text-[13px]"
            >
              <span>{t.nav.cvPdf}</span>
              <span aria-hidden="true">↓</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={
                mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
              }
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-white/20 bg-white/[0.06] text-white transition-colors hover:border-white/40 min-[1040px]:hidden"
            >
              <span
                className={`block h-[1.5px] w-5 transition-transform duration-300 ${
                  isLight ? 'bg-[#1c1510]' : 'bg-white'
                } ${mobileMenuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`}
              />
              <span
                className={`block h-[1.5px] w-5 transition-opacity duration-200 ${
                  isLight ? 'bg-[#1c1510]' : 'bg-white'
                } ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}
              />
              <span
                className={`block h-[1.5px] w-5 transition-transform duration-300 ${
                  isLight ? 'bg-[#1c1510]' : 'bg-white'
                } ${mobileMenuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay Menu Mobile (< 1040px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.mobileNavAria}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 flex flex-col justify-between px-6 pt-24 pb-8 min-[1040px]:hidden"
            style={{
              zIndex: 195,
              backgroundColor: isLight
                ? 'rgba(246, 241, 233, 0.985)'
                : 'rgba(7, 5, 4, 0.985)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            <nav
              aria-label={t.nav.mobileNavAria}
              className="flex flex-col gap-3 overflow-y-auto"
            >
              {navItems.map((item, idx) => {
                const isActive = activeRoute === item.route;
                return (
                  <motion.a
                    key={item.route}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: idx * 0.05,
                      duration: 0.35,
                      ease: [0.16, 0.84, 0.3, 1],
                    }}
                    className={`group flex items-baseline justify-between border-b border-white/10 py-3 font-display text-[2.4rem] font-medium leading-[1.08] tracking-[-0.02em] transition-colors ${
                      isActive
                        ? 'text-[#e2c08a]'
                        : 'text-white hover:text-[#e2c08a]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-sm font-sans uppercase tracking-[0.18em] text-[#928b81]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={CONTACT_LINKS.cvUrl}
                download={CONTACT_LINKS.cvDownloadName}
                className="btn-pill btn-pill-solid w-full justify-center py-3 text-sm sm:w-auto"
              >
                <span>{t.nav.cvPdf}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                className="text-center text-sm text-[#bcb6ad] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                {CONTACT_LINKS.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
