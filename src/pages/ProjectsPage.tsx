import React, { useMemo } from 'react';
import {
  Anchor,
  ArrowUpRight,
  Cpu,
  Filter,
  GraduationCap,
  Leaf,
  RotateCcw,
} from 'lucide-react';
import { ExpandableProjectCard } from '../components/projects/ExpandableProjectCard';
import { Reveal } from '../components/ui/Reveal';
import { TOOL_TAGS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { getProjectsForTool } from '../data/relations';
import type { ProjectFilterCategory } from '../hooks/usePortfolioRoute';

export interface ProjectsPageProps {
  activeCategory: ProjectFilterCategory;
  activeToolId: string | null;
  onChangeCategory: (category: ProjectFilterCategory) => void;
  onClearToolFilter: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectAc: (acCode: string) => void;
  onGoCompetences: () => void;
  onGoPersoProjects: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  activeCategory,
  activeToolId,
  onChangeCategory,
  onClearToolFilter,
  onSelectProject,
  onSelectAc,
  onGoCompetences,
  onGoPersoProjects,
}) => {
  const activeTool = useMemo(
    () =>
      activeToolId
        ? TOOL_TAGS.find(
            (t) => t.id === activeToolId || t.label === activeToolId
          ) ?? null
        : null,
    [activeToolId]
  );

  const toolMatchedIds = useMemo(() => {
    if (!activeToolId) return null;
    return new Set(getProjectsForTool(activeToolId).map((p) => p.id));
  }, [activeToolId]);

  const saeProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.category === 'sae' &&
          (!toolMatchedIds || toolMatchedIds.has(p.id))
      ),
    [toolMatchedIds]
  );

  const navalProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.category === 'naval' &&
          (!toolMatchedIds || toolMatchedIds.has(p.id))
      ),
    [toolMatchedIds]
  );

  const persoMatchedByTool = useMemo(() => {
    if (!toolMatchedIds) return [];
    return PROJECTS.filter(
      (p) => p.category === 'perso' && toolMatchedIds.has(p.id)
    );
  }, [toolMatchedIds]);

  const showSaeSection = activeCategory === 'all' || activeCategory === 'sae';
  const showNavalSection =
    activeCategory === 'all' || activeCategory === 'naval';

  const totalDisplayed =
    (showSaeSection ? saeProjects.length : 0) +
    (showNavalSection ? navalProjects.length : 0);

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* En-tête .svc-plaque + Filtre segmenté pilule */}
      <Reveal>
        <section
          aria-labelledby="projects-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="micro-label text-[#e2c08a]">
                RUBRIQUE 02 · RÉALISATIONS ACADÉMIQUES &amp; INDUSTRIELLES
              </p>
              <h1 id="projects-page-title" className="section-h2 mt-2 text-white">
                Projets SAÉ &amp; Alternance Naval Group
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                5 projets universitaires menés à l’IUT de Toulon (BUT 1 &amp; BUT
                2 GEII) et 3 missions industrielles réalisées en alternance au
                Département 2EA de Naval Group Toulon.
              </p>
            </div>

            {/* Filtre segmenté pilule */}
            <div
              role="group"
              aria-label="Filtrer par catégorie de projet"
              className="inline-flex shrink-0 flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.03] p-1.5 sm:flex-nowrap sm:rounded-full"
            >
              <button
                type="button"
                onClick={() => onChangeCategory('all')}
                aria-pressed={activeCategory === 'all'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'all'
                    ? 'bg-white text-[#070504] shadow-[0_6px_18px_-6px_rgba(226,192,138,0.55)]'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                Tous (8)
              </button>
              <button
                type="button"
                onClick={() => onChangeCategory('sae')}
                aria-pressed={activeCategory === 'sae'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'sae'
                    ? 'bg-white text-[#070504] shadow-[0_6px_18px_-6px_rgba(226,192,138,0.55)]'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                Projets SAÉ IUT (5)
              </button>
              <button
                type="button"
                onClick={() => onChangeCategory('naval')}
                aria-pressed={activeCategory === 'naval'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'naval'
                    ? 'bg-white text-[#070504] shadow-[0_6px_18px_-6px_rgba(226,192,138,0.55)]'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                Alternance Naval Group (3)
              </button>
            </div>
          </div>

          {/* Barre d'état filtre outil actif + Liens croisés rapides */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {activeTool ? (
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e2c08a]/50 bg-[#d57a2a]/15 px-4 py-1.5 text-xs text-white">
                  <Filter
                    className="h-3.5 w-3.5 text-[#e2c08a]"
                    aria-hidden="true"
                  />
                  <span>
                    Filtre outil actif :{' '}
                    <strong className="text-[#e2c08a]">
                      {activeTool.label}
                    </strong>{' '}
                    ({totalDisplayed} résultat{totalDisplayed > 1 ? 's' : ''})
                  </span>
                  <button
                    type="button"
                    onClick={onClearToolFilter}
                    className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-white hover:text-[#070504]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Réinitialiser le filtre</span>
                  </button>
                </div>
              ) : (
                <span className="text-xs text-[#bcb6ad]">
                  Astuce : cliquez sur un badge{' '}
                  <span className="text-[#e2c08a]">ACxx.xx</span> sur n’importe
                  quelle carte pour ouvrir directement sa fiche compétence
                  Niveau 3.
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onGoPersoProjects}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-3.5 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-300 hover:bg-emerald-400 hover:text-[#070504]"
              >
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Synergie SAÉ 4.01 ↔ Projets Perso</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGoCompetences}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#e2c08a] hover:text-[#e2c08a]"
              >
                <span>Référentiel Fiches AC</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {persoMatchedByTool.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
              <span>
                L’outil <strong>{activeTool?.label}</strong> est également
                mobilisé dans {persoMatchedByTool.length} projet
                {persoMatchedByTool.length > 1 ? 's' : ''} personnel
                {persoMatchedByTool.length > 1 ? 's' : ''} (
                {persoMatchedByTool.map((p) => p.title).join(', ')}).
              </span>
              <button
                type="button"
                onClick={onGoPersoProjects}
                className="inline-flex items-center gap-1 font-medium text-emerald-300 underline underline-offset-4 hover:text-white"
              >
                <span>Voir dans Projets Perso</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      </Reveal>

      {/* ============================================================
          SECTION A — PROJETS UNIVERSITAIRES (SAÉ — IUT DE TOULON)
      ============================================================ */}
      {showSaeSection && (
        <Reveal delay={60}>
          <section
            aria-labelledby="section-sae-title"
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 px-1">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/18 bg-white/[0.05] text-[#e2c08a]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="micro-label text-[0.66rem] text-[#e2c08a]">
                    SECTION A · IUT DE TOULON (CAMPUS DE LA GARDE)
                  </p>
                  <h2
                    id="section-sae-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    Projets Universitaires (SAÉ)
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#bcb6ad]">
                {saeProjects.length} projet{saeProjects.length > 1 ? 's' : ''}
              </span>
            </div>

            {saeProjects.length > 0 ? (
              <div className="flex flex-col gap-4">
                {saeProjects.map((project) => (
                  <ExpandableProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                    onSelectAc={onSelectAc}
                    onOpenSynergy={onGoPersoProjects}
                  />
                ))}
              </div>
            ) : (
              <div className="glass rounded-3xl p-6 text-center text-sm text-[#bcb6ad]">
                Aucune SAÉ ne correspond au filtre outil actif.{' '}
                <button
                  type="button"
                  onClick={onClearToolFilter}
                  className="ml-1 font-medium text-[#e2c08a] underline underline-offset-4"
                >
                  Réinitialiser le filtre
                </button>
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* ============================================================
          SECTION B — ALTERNANCE — NAVAL GROUP (SITE DE TOULON)
      ============================================================ */}
      {showNavalSection && (
        <Reveal delay={90}>
          <section
            aria-labelledby="section-naval-title"
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 px-1">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#e2c08a]/40 bg-[#d57a2a]/15 text-[#e2c08a]">
                  <Anchor className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="micro-label text-[0.66rem] text-[#e2c08a]">
                    SECTION B · DÉPARTEMENT 2EA · BASE NAVALE DE TOULON
                  </p>
                  <h2
                    id="section-naval-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    Alternance — Naval Group (MCO &amp; Prototypage)
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/12 px-3 py-1 text-xs text-[#e2c08a]">
                {navalProjects.length} mission
                {navalProjects.length > 1 ? 's' : ''}
              </span>
            </div>

            {navalProjects.length > 0 ? (
              <div className="flex flex-col gap-4">
                {navalProjects.map((project) => (
                  <ExpandableProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                    onSelectAc={onSelectAc}
                    onOpenSynergy={onGoPersoProjects}
                  />
                ))}
              </div>
            ) : (
              <div className="glass rounded-3xl p-6 text-center text-sm text-[#bcb6ad]">
                Aucune mission Naval Group ne correspond au filtre outil actif.{' '}
                <button
                  type="button"
                  onClick={onClearToolFilter}
                  className="ml-1 font-medium text-[#e2c08a] underline underline-offset-4"
                >
                  Réinitialiser le filtre
                </button>
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* Encart passerelle Projets Perso & Fiches AC */}
      <Reveal delay={110}>
        <section className="glass plaque-ring flex flex-col justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="micro-label text-[0.65rem] text-emerald-300">
                PASSERELLE TRANSVERSALE · PROJETS PERSO &amp; COMPÉTENCES
              </p>
              <h3 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                Découvrir aussi mes Projets Perso &amp; les 16 Fiches AC
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                Explorez mes réalisations personnelles (centrale solaire 3 kW et
                afficheur ESP32) ou consultez directement les fiches
                compétences AC détaillées.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onGoPersoProjects}
              className="btn-pill btn-pill-solid text-xs sm:text-sm"
            >
              <span>Ouvrir Projets Perso</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onGoCompetences}
              className="btn-pill text-xs sm:text-sm"
            >
              <span>Voir les 16 Fiches AC</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </Reveal>
    </div>
  );
};
