import React, { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { HeroSection } from '../components/hero/HeroSection';
import { ExpandableProjectCard } from '../components/projects/ExpandableProjectCard';
import { Reveal } from '../components/ui/Reveal';
import {
  CONTACT_LINKS,
  PROFILE_DATA,
  QUICK_ACCESS_CARDS,
  TIMELINE_ITEMS,
  TOOL_TAGS,
} from '../data/profile';
import {
  getAcsForTool,
  getProjectById,
  getProjectsForTool,
} from '../data/relations';
import type {
  GoCompetencesOptions,
  GoProjectsOptions,
} from '../hooks/usePortfolioRoute';
import type { Project, QuickAccessCard } from '../types/portfolio';

export interface HomePageProps {
  onGoProjects: (options?: GoProjectsOptions) => void;
  onSelectProject: (projectId: string) => void;
  onGoCompetences: (options?: GoCompetencesOptions) => void;
  onSelectAc: (acCode: string) => void;
  onGoPersoProjects: () => void;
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
  onSelectAc,
  onGoPersoProjects,
  onGoContact,
}) => {
  const [selectedToolId, setSelectedToolId] = useState<string>(
    TOOL_TAGS[0]?.id ?? 'kicad-pcb'
  );

  const selectedTool = useMemo(
    () => TOOL_TAGS.find((t) => t.id === selectedToolId) ?? TOOL_TAGS[0],
    [selectedToolId]
  );

  const toolProjects = useMemo(
    () => (selectedTool ? getProjectsForTool(selectedTool.id) : []),
    [selectedTool]
  );

  const toolAcs = useMemo(
    () => (selectedTool ? getAcsForTool(selectedTool.id) : []),
    [selectedTool]
  );

  const signatureProjects = useMemo(
    () =>
      SIGNATURE_PROJECT_IDS.map((id) => getProjectById(id)).filter(
        (p): p is Project => Boolean(p)
      ),
    []
  );

  const handleQuickAccess = (card: QuickAccessCard) => {
    switch (card.route) {
      case 'projets':
        onGoProjects(
          card.categoryFilter && card.categoryFilter !== 'perso'
            ? { category: card.categoryFilter }
            : undefined
        );
        break;
      case 'competences':
        onGoCompetences();
        break;
      case 'projets-perso':
        onGoPersoProjects();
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
            PLAQUE 01 · IDENTITÉ & ALTERNANCE NAVAL GROUP
        ============================================================ */}
        <Reveal>
          <section
            aria-labelledby="plaque-01-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  01 · IDENTITÉ, FORMATION &amp; ALTERNANCE
                </p>
                <h2 id="plaque-01-title" className="section-h2 mt-2 text-white">
                  {PROFILE_DATA.fullName}{' '}
                  <span className="text-[#bcb6ad] font-normal text-2xl sm:text-3xl">
                    · {PROFILE_DATA.age} ans
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5">
                <img
                  src={PROFILE_DATA.geiiLogoUrl}
                  alt="Logo IUT de Toulon GEII"
                  className="h-8 w-auto object-contain brightness-110"
                  loading="lazy"
                />
                <div className="text-xs leading-tight text-[#bcb6ad]">
                  <p className="font-medium text-white">IUT de Toulon</p>
                  <p>Département GEII · {PROFILE_DATA.period}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Colonne gauche : Formation & Objectif */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="glass rounded-3xl p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c08a]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Cursus universitaire</span>
                  </div>
                  <p className="font-display text-lg font-medium text-white sm:text-xl">
                    {PROFILE_DATA.formation}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#e2c08a]">
                    {PROFILE_DATA.parcours}
                  </p>
                  <p className="mt-1 text-xs text-[#bcb6ad]">
                    {PROFILE_DATA.school}
                  </p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="micro-label mb-2 text-[0.65rem] text-[#e2c08a]">
                      Objectif professionnel
                    </p>
                    <p className="text-sm leading-relaxed text-[#bcb6ad]">
                      {PROFILE_DATA.objective}
                    </p>
                  </div>
                </div>

                {/* Badges authentiques */}
                <div className="flex flex-wrap gap-2">
                  {PROFILE_DATA.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/12 px-3 py-1.5 text-xs font-medium text-[#e2c08a]"
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert}</span>
                    </span>
                  ))}
                  {PROFILE_DATA.languages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/90"
                    >
                      {lang}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/90">
                    {PROFILE_DATA.mobility}
                  </span>
                </div>
              </div>

              {/* Colonne droite : Alternance Naval Group & Encadrement */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                <div className="glass plaque-ring rounded-3xl p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c08a]">
                      <Anchor className="h-4 w-4" aria-hidden="true" />
                      <span>Alternance en entreprise</span>
                    </div>
                    <span className="rounded-full border border-[#d57a2a]/45 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#e2c08a]">
                      Département 2EA
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-medium text-white sm:text-xl">
                    {PROFILE_DATA.alternance.company}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#e2c08a]">
                    {PROFILE_DATA.alternance.department}
                  </p>
                  <p className="mt-1 text-sm text-white/90">
                    {PROFILE_DATA.alternance.service}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#bcb6ad]">
                    {PROFILE_DATA.alternance.scope}
                  </p>

                  {/* Encadrement explicite */}
                  <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/35 px-3.5 py-3">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#928b81]">
                        <UserCheck
                          className="h-3.5 w-3.5 text-[#d57a2a]"
                          aria-hidden="true"
                        />
                        <span>Tuteur entreprise</span>
                      </div>
                      <p className="mt-1 font-display text-sm font-medium text-white">
                        {PROFILE_DATA.supervision.companyTutor}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/35 px-3.5 py-3">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#928b81]">
                        <BookOpen
                          className="h-3.5 w-3.5 text-[#e2c08a]"
                          aria-hidden="true"
                        />
                        <span>Tutrice universitaire</span>
                      </div>
                      <p className="mt-1 font-display text-sm font-medium text-white">
                        {PROFILE_DATA.supervision.universityTutor}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Points clés d'intervention */}
                <ul className="glass space-y-2 rounded-3xl p-5 text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                  {PROFILE_DATA.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#d57a2a]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 02 · PARCOURS & FORMATION (TIMELINE 4 JALONS)
        ============================================================ */}
        <Reveal delay={60}>
          <section
            aria-labelledby="plaque-02-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  02 · PARCOURS &amp; FORMATION
                </p>
                <h2 id="plaque-02-title" className="section-h2 mt-2 text-white">
                  De la STI2D SIN au BUT 3 GEII (AII)
                </h2>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs text-[#bcb6ad]">
                4 jalons · 2024 → 2027
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {TIMELINE_ITEMS.map((item, idx) => {
                const isAlternance = item.id === 'but2-alternance';
                return (
                  <article
                    key={item.id}
                    className={`glass flex flex-col justify-between rounded-3xl p-5 transition-colors hover:border-white/30 ${
                      isAlternance ? 'plaque-ring' : ''
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#e2c08a]">
                          0{idx + 1} · {item.period}
                        </span>
                        {item.badge && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] ${
                              isAlternance
                                ? 'border-[#e2c08a]/50 bg-[#d57a2a]/20 text-[#e2c08a]'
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
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 03 · ACCÈS RAPIDES CLÉS (CARTES .glass + .plaque-ring)
        ============================================================ */}
        <Reveal delay={80}>
          <section
            aria-labelledby="plaque-03-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  03 · ACCÈS RAPIDES CLÉS
                </p>
                <h2 id="plaque-03-title" className="section-h2 mt-2 text-white">
                  Explorer le portfolio en 1 clic
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#bcb6ad] sm:text-sm">
                Navigation directe vers les compétences BUT GEII, les missions
                Naval Group, les SAÉ IUT, l’écosystème solaire 3 kW et le CV.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {QUICK_ACCESS_CARDS.map((card, idx) => (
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
                    <span>Accéder à la rubrique</span>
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
                    DOSSIER CANDIDATURE · DOCUMENT OFFICIEL
                  </p>
                  <h3 className="font-display text-base font-medium text-white sm:text-lg">
                    Télécharger le CV complet de {PROFILE_DATA.fullName} (PDF)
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
                  <span>Télécharger le CV (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={onGoContact}
                  className="btn-pill text-xs sm:text-sm"
                >
                  <span>Page Contact &amp; Aperçu</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 04 · OUTILS & COMPÉTENCES PRO (9 TAGS INTERACTIFS)
        ============================================================ */}
        <Reveal delay={100}>
          <section
            aria-labelledby="plaque-04-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  04 · OUTILS &amp; COMPÉTENCES PRO
                </p>
                <h2 id="plaque-04-title" className="section-h2 mt-2 text-white">
                  Maillage technique interactif
                </h2>
              </div>
              <span className="text-xs text-[#bcb6ad]">
                Sélectionner un outil pour explorer ses projets et fiches AC
                associés
              </span>
            </div>

            {/* 9 pilules cliquables */}
            <div
              role="tablist"
              aria-label="Outils et compétences techniques"
              className="flex flex-wrap gap-2"
            >
              {TOOL_TAGS.map((tool) => {
                const isSelected = tool.id === selectedTool?.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedToolId(tool.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                      isSelected
                        ? 'border-[#e2c08a] bg-white text-[#070504] shadow-[0_10px_28px_-10px_rgba(226,192,138,0.6)]'
                        : 'border-white/15 bg-white/[0.04] text-[#bcb6ad] hover:border-white/35 hover:text-white'
                    }`}
                  >
                    <Wrench
                      className={`h-3.5 w-3.5 ${
                        isSelected ? 'text-[#c66320]' : 'text-[#e2c08a]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tool.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Panneau dynamique verre fumé */}
            {selectedTool && (
              <div
                role="tabpanel"
                aria-label={`Détails de l'outil ${selectedTool.label}`}
                className="glass mt-5 rounded-3xl p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="micro-label text-[0.66rem] text-[#e2c08a]">
                      {selectedTool.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-white sm:text-2xl">
                      {selectedTool.label}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#bcb6ad]">
                      {selectedTool.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onGoProjects({ toolId: selectedTool.id })}
                    className="btn-pill btn-pill-solid shrink-0 text-xs sm:text-sm"
                  >
                    <span>Filtrer dans Projets &amp; Alternance</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Projets liés cliquables */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Projets liés ({toolProjects.length})</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {toolProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => onSelectProject(project.id)}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-[#e2c08a]/60 hover:bg-white/[0.07]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-white group-hover:text-[#e2c08a] sm:text-sm">
                              {project.indexLabel} · {project.title}
                            </p>
                            <p className="truncate text-[11px] text-[#928b81]">
                              {project.subtitle}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#bcb6ad] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2c08a]"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Fiches AC liées cliquables */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fiches AC liées ({toolAcs.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {toolAcs.map((ac) => (
                        <button
                          key={ac.code}
                          type="button"
                          onClick={() => onSelectAc(ac.code)}
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-[#e2c08a]/60 hover:bg-white/[0.07]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2 py-0.5 text-[11px] font-medium text-[#e2c08a]">
                                {ac.code}
                              </span>
                              <span className="text-[11px] text-[#928b81]">
                                {ac.competenceName} · {ac.evaluationDisplay}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-white/90 group-hover:text-white">
                              {ac.title}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#bcb6ad] group-hover:text-[#e2c08a]"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </Reveal>

        {/* ============================================================
            PLAQUE 05 · APERÇU PROJETS SIGNATURES
        ============================================================ */}
        <Reveal delay={120}>
          <section
            aria-labelledby="plaque-05-title"
            className="svc-plaque p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="micro-label text-[#e2c08a]">
                  05 · APERÇU PROJETS SIGNATURES
                </p>
                <h2 id="plaque-05-title" className="section-h2 mt-2 text-white">
                  Réalisations emblématiques
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#bcb6ad]">
                <Compass className="h-4 w-4 text-[#d57a2a]" aria-hidden="true" />
                <span>Survoler ou cliquer pour déployer l’aperçu</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {signatureProjects.map((project) => (
                <ExpandableProjectCard
                  key={project.id}
                  project={project}
                  onSelectProject={onSelectProject}
                  onSelectAc={onSelectAc}
                  onOpenSynergy={onGoPersoProjects}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="text-xs text-[#bcb6ad] sm:text-sm">
                Chaque projet est directement relié aux fiches AC du référentiel
                BUT GEII et aux preuves photographiques associées.
              </p>
              <button
                type="button"
                onClick={() => onGoProjects()}
                className="btn-pill btn-pill-solid text-sm"
              >
                <span>Voir tous les projets &amp; l’alternance (8)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
};
