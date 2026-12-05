import React, { useMemo } from 'react';
import {
  Anchor,
  ArrowUpRight,
  Cpu,
  Expand,
  Filter,
  GraduationCap,
  Leaf,
  RotateCcw,
} from 'lucide-react';
import { ExpandableProjectCard } from '../components/projects/ExpandableProjectCard';
import { SolarSynergySchematic } from '../components/schematics/SolarSynergySchematic';
import { Reveal } from '../components/ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { UI_TEXT } from '../data/i18n';
import {
  getLocalizedPersoTerrainGallery,
  getLocalizedProjects,
  getLocalizedProjectsForTool,
  getLocalizedToolTags,
} from '../data/localized';
import type { ProjectFilterCategory } from '../hooks/usePortfolioRoute';
import type { CompetenceBlock, ProjectImage } from '../types/portfolio';

export interface ProjectsPageProps {
  activeCategory: ProjectFilterCategory;
  activeToolId: string | null;
  onChangeCategory: (category: ProjectFilterCategory) => void;
  onClearToolFilter: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectCompetence: (block: CompetenceBlock) => void;
  onGoCompetences: () => void;
  onOpenLightbox: (images: ProjectImage[], initialIndex?: number) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  activeCategory,
  activeToolId,
  onChangeCategory,
  onClearToolFilter,
  onSelectProject,
  onSelectCompetence,
  onGoCompetences,
  onOpenLightbox,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].projectsPage;
  const allProjects = useMemo(() => getLocalizedProjects(lang), [lang]);
  const allTools = useMemo(() => getLocalizedToolTags(lang), [lang]);
  const terrainGallery = useMemo(
    () => getLocalizedPersoTerrainGallery(lang),
    [lang]
  );

  const activeTool = useMemo(
    () =>
      activeToolId
        ? allTools.find(
            (tool) => tool.id === activeToolId || tool.label === activeToolId
          ) ?? null
        : null,
    [activeToolId, allTools]
  );

  const toolMatchedIds = useMemo(() => {
    if (!activeToolId) return null;
    return new Set(
      getLocalizedProjectsForTool(activeToolId, lang).map((p) => p.id)
    );
  }, [activeToolId, lang]);

  const saeProjects = useMemo(
    () =>
      allProjects.filter(
        (p) =>
          p.category === 'sae' &&
          (!toolMatchedIds || toolMatchedIds.has(p.id))
      ),
    [allProjects, toolMatchedIds]
  );

  const navalProjects = useMemo(
    () =>
      allProjects.filter(
        (p) =>
          p.category === 'naval' &&
          (!toolMatchedIds || toolMatchedIds.has(p.id))
      ),
    [allProjects, toolMatchedIds]
  );

  const persoProjects = useMemo(
    () =>
      allProjects.filter(
        (p) =>
          p.category === 'perso' &&
          (!toolMatchedIds || toolMatchedIds.has(p.id))
      ),
    [allProjects, toolMatchedIds]
  );

  const showSaeSection = activeCategory === 'all' || activeCategory === 'sae';
  const showNavalSection =
    activeCategory === 'all' || activeCategory === 'naval';
  const showPersoSection =
    activeCategory === 'all' || activeCategory === 'perso';

  const totalDisplayed =
    (showSaeSection ? saeProjects.length : 0) +
    (showNavalSection ? navalProjects.length : 0) +
    (showPersoSection ? persoProjects.length : 0);

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* En-tête .svc-plaque + Filtre segmenté 4 pilules */}
      <Reveal>
        <section
          aria-labelledby="projects-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="micro-label text-[#e2c08a]">{t.eyebrow}</p>
              <h1 id="projects-page-title" className="section-h2 mt-2 text-white">
                {t.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                {t.description}
              </p>
            </div>

            {/* Filtre segmenté pilule : Tous / Projets Univ / Projets Pro / Projets Perso */}
            <div
              role="group"
              aria-label={t.title}
              className="inline-flex shrink-0 flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.03] p-1.5 sm:rounded-full"
            >
              <button
                type="button"
                onClick={() => onChangeCategory('all')}
                aria-pressed={activeCategory === 'all'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'all'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.filterAll}
              </button>
              <button
                type="button"
                onClick={() => onChangeCategory('sae')}
                aria-pressed={activeCategory === 'sae'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'sae'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.filterUniv}
              </button>
              <button
                type="button"
                onClick={() => onChangeCategory('naval')}
                aria-pressed={activeCategory === 'naval'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'naval'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.filterPro}
              </button>
              <button
                type="button"
                onClick={() => onChangeCategory('perso')}
                aria-pressed={activeCategory === 'perso'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeCategory === 'perso'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.filterPerso}
              </button>
            </div>
          </div>

          {/* Barre d'état filtre outil actif + Lien vers Compétences */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {activeTool ? (
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e2c08a]/50 bg-[#d57a2a]/15 px-4 py-1.5 text-xs text-white">
                  <Filter
                    className="h-3.5 w-3.5 text-[#e2c08a]"
                    aria-hidden="true"
                  />
                  <span>
                    {t.activeToolPrefix}{' '}
                    <strong className="text-[#e2c08a]">
                      {activeTool.label}
                    </strong>{' '}
                    ({totalDisplayed}{' '}
                    {totalDisplayed > 1 ? t.resultPlural : t.resultSingular})
                  </span>
                  <button
                    type="button"
                    onClick={onClearToolFilter}
                    className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-white hover:text-[#070504]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{t.resetFilter}</span>
                  </button>
                </div>
              ) : (
                <span className="text-xs text-[#bcb6ad]">
                  {t.tipBefore}{' '}
                  <span className="text-[#e2c08a]">{t.tipHighlight}</span>{' '}
                  {t.tipAfter}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onGoCompetences}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#e2c08a] hover:text-[#e2c08a]"
            >
              <span>{t.goCompetencesBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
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
                    {t.secAEyebrow}
                  </p>
                  <h2
                    id="section-sae-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {t.secATitle}
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#bcb6ad]">
                {saeProjects.length}{' '}
                {saeProjects.length > 1 ? t.projectPlural : t.projectSingular}
              </span>
            </div>

            {saeProjects.length > 0 ? (
              <div className="flex flex-col gap-4">
                {saeProjects.map((project) => (
                  <ExpandableProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                    onSelectCompetence={onSelectCompetence}
                  />
                ))}
              </div>
            ) : (
              <div className="glass rounded-3xl p-6 text-center text-sm text-[#bcb6ad]">
                {t.emptyUniv}{' '}
                <button
                  type="button"
                  onClick={onClearToolFilter}
                  className="ml-1 font-medium text-[#e2c08a] underline underline-offset-4"
                >
                  {t.resetFilter}
                </button>
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* ============================================================
          SECTION B — PROJETS PROFESSIONNELS (NAVAL GROUP)
      ============================================================ */}
      {showNavalSection && (
        <Reveal delay={80}>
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
                    {t.secBEyebrow}
                  </p>
                  <h2
                    id="section-naval-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {t.secBTitle}
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/12 px-3 py-1 text-xs text-[#e2c08a]">
                {navalProjects.length}{' '}
                {navalProjects.length > 1 ? t.missionPlural : t.missionSingular}
              </span>
            </div>

            {navalProjects.length > 0 ? (
              <div className="flex flex-col gap-4">
                {navalProjects.map((project) => (
                  <ExpandableProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                    onSelectCompetence={onSelectCompetence}
                  />
                ))}
              </div>
            ) : (
              <div className="glass rounded-3xl p-6 text-center text-sm text-[#bcb6ad]">
                {t.emptyPro}{' '}
                <button
                  type="button"
                  onClick={onClearToolFilter}
                  className="ml-1 font-medium text-[#e2c08a] underline underline-offset-4"
                >
                  {t.resetFilter}
                </button>
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* ============================================================
          SECTION C — PROJETS PERSONNELS (SOLAIRE 3 KW & IOT ESP32)
      ============================================================ */}
      {showPersoSection && (
        <Reveal delay={100}>
          <section
            aria-labelledby="section-perso-title"
            className="flex flex-col gap-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 px-1">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="micro-label text-[0.66rem] text-emerald-300">
                    {t.secCEyebrow}
                  </p>
                  <h2
                    id="section-perso-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {t.secCTitle}
                  </h2>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-xs text-emerald-300">
                {persoProjects.length}{' '}
                {persoProjects.length > 1 ? t.projectPlural : t.projectSingular}
              </span>
            </div>

            {persoProjects.length > 0 ? (
              <>
                <div className="flex flex-col gap-4">
                  {persoProjects.map((project) => (
                    <ExpandableProjectCard
                      key={project.id}
                      project={project}
                      onSelectProject={onSelectProject}
                      onSelectCompetence={onSelectCompetence}
                    />
                  ))}
                </div>

                {/* Encart signature couplage des 2 projets perso + 4 photos terrain */}
                <div className="svc-plaque plaque-ring p-6 sm:p-10">
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 to-[#d57a2a]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                        <Leaf
                          className="h-3.5 w-3.5 text-emerald-300"
                          aria-hidden="true"
                        />
                        <span>{t.couplageBadge}</span>
                      </span>
                      <h3 className="mt-3 font-display text-xl font-medium text-white sm:text-2xl">
                        {t.couplageTitle}
                      </h3>
                      <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                        {t.couplageDesc}
                      </p>
                    </div>
                  </div>

                  <SolarSynergySchematic
                    mode="perso"
                    onNavigateProject={onSelectProject}
                    onNavigateCompetence={onSelectCompetence}
                  />

                  <div className="mt-8">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="micro-label text-[0.64rem] text-emerald-300">
                          {t.terrainEyebrow}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-medium text-white">
                          {t.terrainTitle}
                        </h4>
                      </div>
                      <span className="text-xs text-[#bcb6ad]">
                        {t.terrainHint}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {terrainGallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => onOpenLightbox(terrainGallery, idx)}
                          aria-label={`${t.openFullscreenPrefix} ${img.caption}`}
                          className="glass group flex flex-col overflow-hidden rounded-3xl text-left transition-all hover:border-[#e2c08a]/65"
                        >
                          <div className="keep-dark relative aspect-[4/3] w-full overflow-hidden bg-black/60">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#070504]">
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                          <div className="p-3.5">
                            <p className="text-xs leading-snug text-white/90">
                              {img.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="glass rounded-3xl p-6 text-center text-sm text-[#bcb6ad]">
                {t.emptyPerso}{' '}
                <button
                  type="button"
                  onClick={onClearToolFilter}
                  className="ml-1 font-medium text-[#e2c08a] underline underline-offset-4"
                >
                  {t.resetFilter}
                </button>
              </div>
            )}
          </section>
        </Reveal>
      )}

      {/* Encart passerelle vers Compétences & Outils Pro */}
      <Reveal delay={110}>
        <section className="glass plaque-ring flex flex-col justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e2c08a]/40 bg-[#d57a2a]/15 text-[#e2c08a]">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="micro-label text-[0.65rem] text-[#e2c08a]">
                {t.bridgeEyebrow}
              </p>
              <h3 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                {t.bridgeTitle}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                {t.bridgeDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoCompetences}
            className="btn-pill btn-pill-solid shrink-0 text-xs sm:text-sm"
          >
            <span>{t.openCompetencesBtn}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      </Reveal>
    </div>
  );
};
