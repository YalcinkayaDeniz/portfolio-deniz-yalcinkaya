import React from 'react';
import { CONTACT_LINKS, PROFILE_DATA } from '../../data/profile';

export interface FooterProps {
  onNavigateHome: () => void;
  onNavigateCompetences: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateCompetences,
}) => {
  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      role="contentinfo"
      className="relative z-10 mt-24 border-t border-white/10 bg-[#070504]/60 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        {/* Identité & Logo IUT GEII Toulon */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex w-fit items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] px-3 py-2 backdrop-blur-sm">
            <img
              src={PROFILE_DATA.geiiLogoUrl}
              alt="Logo IUT de Toulon — Département GEII"
              className="h-7 w-auto object-contain opacity-85 brightness-110"
              loading="lazy"
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-wide text-[#bcb6ad]">
              © 2026 {PROFILE_DATA.fullName} · BUT 3 GEII Parcours AII (IUT de
              Toulon) · Alternant Naval Group
            </p>
            <p className="text-[11px] text-[#928b81]">
              {PROFILE_DATA.alternance.department} · {PROFILE_DATA.alternance.site}
            </p>
          </div>
        </div>

        {/* Liens rapides */}
        <nav
          aria-label="Liens rapides pied de page"
          className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#bcb6ad]"
        >
          <a
            href="#/accueil"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="transition-colors hover:text-white"
          >
            Accueil
          </a>
          <a
            href="#/competences"
            onClick={(e) => {
              e.preventDefault();
              onNavigateCompetences();
            }}
            className="transition-colors hover:text-white"
          >
            Compétences
          </a>
          <a
            href={CONTACT_LINKS.cvUrl}
            download={CONTACT_LINKS.cvDownloadName}
            className="transition-colors hover:text-[#e2c08a]"
          >
            CV (PDF)
          </a>
          <a
            href={`mailto:${CONTACT_LINKS.email}`}
            className="transition-colors hover:text-white"
          >
            Email
          </a>
          <a
            href={CONTACT_LINKS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_LINKS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white hover:text-black"
          >
            <span>Haut de page</span>
            <span aria-hidden="true">↑</span>
          </button>
        </nav>
      </div>
    </footer>
  );
};
