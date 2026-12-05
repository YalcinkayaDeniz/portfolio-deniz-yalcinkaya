import React, { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Download,
  FileText,
  UserCheck,
} from 'lucide-react';
import { HeroSection } from '../components/hero/HeroSection';
import { ExpandableProjectCard } from '../components/projects/ExpandableProjectCard';
import { Reveal } from '../components/ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { UI_TEXT } from '../data/i18n';
import {
  getLocalizedProfile,
  getLocalizedProjectById,
  getLocalizedQuickAccess,
  getLocalizedTimeline,
} from '../data/localized';
import { CONTACT_LINKS } from '../data/profile';
import type {
  GoCompetencesOptions,
  GoProjectsOptions,
} from '../hooks/usePortfolioRoute';
import type {
  CompetenceBlock,
  Project,
  QuickAccessCard,
} from '../types/portfolio';

export interface HomePageProps {
  onGoProjects: (options?: GoProjectsOptions) => void;
  onSelectProject: (projectId: string) => void;
  onGoCompetences: (options?: GoCompetencesOptions) => void;
  onSelectCompetence: (block: CompetenceBlock) => void;
  onGoContact: () => void;
}

const SIGNATURE_PROJECT_IDS = [
  'naval-fdi-regulation',
  'sae-shelly-em',
  'naval-cmt-andromede',
] as const;

export const HomePage: React.FC<HomePageProps> = ({
  onGoProjects,
  onSelectProject,
  onGoCompetences,
  onSelectCompetence,
  onGoContact,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const profile = getLocalizedProfile(lang);
  const timelineItems = getLocalizedTimeline(lang);
  const quickAccessCards = getLocalizedQuickAccess(lang);

  const signatureProjects = useMemo(
    () =>
      SIGNATURE_PROJECT_IDS.map((id) => getLocalizedProjectById(id, lang)).filter(
        (p): p is Project => Boolean(p)
      ),
    [lang]
  );

  const handleQuickAccess = (card: QuickAccessCard) => {
    switch (card.route) {
      case 'projets':
        onGoProjects(
          card.categoryFilter ? { category: card.categoryFilter } : undefined
        );
        break;
      case 'competences':
        onGoCompetences();
        break;
      case 'contact':
        onGoContact();
        break;
      default:
        break;
    }
  };

  return (
    <div className="relative z-10">
      {/* HERO 100svh + Pièce 3D Interactive */}
      <HeroSection
        onExploreCompetences={() => onGoCompetences()}
        onExploreProjects={() => onGoProjects()}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 pt-8 pb-8 sm:px-8 lg:gap-20 lg:px-12">
        {/* ============================================================
            PLAQUE 01 · MON PARCOURS — FRISE CHRONOLOGIQUE (LYCÉE → AUJOURD'HUI)
        ============================================================ */}
        <Reveal>
          <section
            aria-labelledby="plaque-01-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            {/* En-tête compact identité & objectif */}
            <div className="mb-8 flex flex-wrap items-start justify-between gap-6 border-b border-white/10 pb-6">
              <div className="max-w-3xl">
                <p className="micro-label text-[#e2c08a]">
                  {t.home.plaque01Eyebrow}
                </p>
                <h2 id="plaque-01-title" className="section-h2 mt-2 text-white">
                  {profile.fullName}{' '}
                  <span className="text-2xl font-normal text-[#bcb6ad] sm:text-3xl">
                    · {profile.age} {t.home.yearsOld}
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                  {profile.objective}
                </p>

                {/* Badges authentiques */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/12 px-3 py-1 text-xs font-medium text-[#e2c08a]"
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert}</span>
                    </span>
                  ))}
                  {profile.languages.map((l) => (
                    <span
                      key={l}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/90"
                    >
                      {l}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                    {profile.mobility}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5">
                <img
                  src={profile.geiiLogoUrl}
                  alt={t.footer.geiiLogoAlt}
                  className="h-8 w-auto object-contain brightness-110"
                  loading="lazy"
                />
                <div className="text-xs leading-tight text-[#bcb6ad]">
                  <p className="font-medium text-white">{t.home.iutName}</p>
                  <p>
                    {t.home.geiiPeriod} · {profile.period}
                  </p>
                </div>
              </div>
            </div>

            {/* Frise chronologique connectée : Horizontale sur Desktop (lg), Verticale sur Mobile/Tablette */}
            <div className="relative">
              {/* Axe horizontal desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[44px] hidden h-[2px] bg-gradient-to-r from-[#928b81]/40 via-[#d57a2a] to-[#e2c08a] lg:block"
              />

              {/* Axe vertical mobile/tablette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-5 top-4 w-[2px] bg-gradient-to-b from-[#928b81]/40 via-[#d57a2a] to-[#e2c08a] lg:hidden"
              />

              <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-4">
                {timelineItems.map((item, idx) => {
                  const isToday = item.id === 'but3-objectif';
                  const isAlternance = item.id === 'but2-alternance';
                  return (
                    <li
                      key={item.id}
                      className="relative flex flex-col pl-14 lg:items-center lg:pl-0"
                    >
                      {/* Période au-dessus du nœud (desktop) */}
                      <span className="mb-2 hidden font-display text-xs font-semibold tracking-[0.16em] text-[#e2c08a] lg:block">
                        {item.period}
                      </span>

                      {/* Nœud sur l'axe */}
                      <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center lg:relative lg:left-auto lg:top-auto">
                        {isToday && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 animate-ping rounded-full bg-[#e2c08a]/25"
                          />
                        )}
                        <span
                          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border font-display text-xs font-semibold transition-transform ${
                            isToday
                              ? 'timeline-today-node'
                              : isAlternance
                                ? 'border-[#d57a2a] bg-[#1d120b] text-[#e2c08a]'
                                : 'border-white/25 bg-[#120d0a] text-white/90'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Connecteur vertical court sur desktop */}
                      <span
                        aria-hidden="true"
                        className="hidden h-5 w-[1.5px] bg-[#928b81]/35 lg:block"
                      />

                      {/* Carte jalon */}
                      <article
                        className={`glass flex w-full flex-1 flex-col justify-between rounded-3xl p-5 transition-colors hover:border-white/30 ${
                          isToday || isAlternance ? 'plaque-ring' : ''
                        }`}
                      >
                        <div>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#e2c08a] lg:hidden">
                              {item.period}
                            </span>
                            {item.badge && (
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] ${
                                  isToday
                                    ? 'border-[#e2c08a] bg-[#e2c08a]/20 text-[#e2c08a]'
                                    : isAlternance
                                      ? 'border-[#d57a2a]/50 bg-[#d57a2a]/20 text-[#e2c08a]'
                                      : 'border-white/15 bg-white/[0.05] text-[#bcb6ad]'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>

                          <h3 className="font-display text-base font-medium leading-snug text-white sm:text-lg">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs font-medium text-[#e2c08a]">
                            {item.organization}
                          </p>
                          <p className="text-[11px] text-[#928b81]">
                            {item.location}
                          </p>
                        </div>

                        <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#bcb6ad]">
                          {item.description}
                        </p>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Rappel discret encadrement */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-[#bcb6ad]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck
                    className="h-3.5 w-3.5 text-[#d57a2a]"
                    aria-hidden="true"
                  />
                  <span>
                    {t.home.companyTutorLabel}{' '}
                    <strong className="font-medium text-white">
                      {profile.supervision.companyTutor}
                    </strong>
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen
                    className="h-3.5 w-3.5 text-[#e2c08a]"
                    aria-hidden="true"
                  />
                  <span>
                    {t.home.universityTutorLabel}{' '}
                    <strong className="font-medium text-white">
                      {profile.supervision.universityTutor}
                    </strong>
                  </span>
                </span>
              </div>
              <span className="text-[11px] text-[#928b81]">
                {profile.alternance.department} · {t.home.navalDeptLabel}
              </span>
            </div>
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 02 · ACCÈS RAPIDES CLÉS
        ============================================================ */}
        <Reveal delay={60}>
          <section
            aria-labelledby="plaque-02-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  {t.home.plaque02Eyebrow}
                </p>
                <h2 id="plaque-02-title" className="section-h2 mt-2 text-white">
                  {t.home.plaque02Title}
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#bcb6ad] sm:text-sm">
                {t.home.plaque02Desc}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickAccessCards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleQuickAccess(card)}
                  className="glass plaque-ring group flex flex-col justify-between rounded-3xl p-5 text-left transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#e2c08a]">
                        {card.metric}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all group-hover:border-[#e2c08a] group-hover:bg-[#e2c08a] group-hover:text-[#070504]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="micro-label text-[0.65rem] text-[#928b81]">
                      0{idx + 1} · {card.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-white group-hover:text-[#e2c08a]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#bcb6ad]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs font-medium text-white/90">
                    <span>{t.home.accessCardCta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Carte d'accès direct Télécharger le CV (PDF) */}
            <div className="mt-4 glass plaque-ring flex flex-col items-start justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:px-7">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e2c08a]/40 bg-[#d57a2a]/15 text-[#e2c08a]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="micro-label text-[0.65rem] text-[#e2c08a]">
                    {t.home.cvEyebrow}
                  </p>
                  <h3 className="font-display text-base font-medium text-white sm:text-lg">
                    {t.home.cvTitlePrefix} {profile.fullName} (PDF)
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CONTACT_LINKS.cvUrl}
                  download={CONTACT_LINKS.cvDownloadName}
                  className="btn-pill btn-pill-solid text-xs sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.downloadCvBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={onGoContact}
                  className="btn-pill text-xs sm:text-sm"
                >
                  <span>{t.home.contactPreviewBtn}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 03 · APERÇU PROJETS SIGNATURES
        ============================================================ */}
        <Reveal delay={90}>
          <section
            aria-labelledby="plaque-03-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  {t.home.plaque03Eyebrow}
                </p>
                <h2 id="plaque-03-title" className="section-h2 mt-2 text-white">
                  {t.home.plaque03Title}
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#bcb6ad]">
                <Compass
                  className="h-4 w-4 text-[#d57a2a]"
                  aria-hidden="true"
                />
                <span>{t.home.hoverHint}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {signatureProjects.map((project) => (
                <ExpandableProjectCard
                  key={project.id}
                  project={project}
                  onSelectProject={onSelectProject}
                  onSelectCompetence={onSelectCompetence}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="text-xs text-[#bcb6ad] sm:text-sm">
                {t.home.plaque03Footer}
              </p>
              <button
                type="button"
                onClick={() => onGoProjects()}
                className="btn-pill btn-pill-solid text-sm"
              >
                <span>{t.home.viewAllProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
};
