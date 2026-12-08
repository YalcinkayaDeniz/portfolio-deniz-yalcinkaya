import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import {
  UI_TEXT,
  getCategoryLabel,
  getCompetenceDisplayName,
} from '../data/i18n';
import {
  getLocalizedAcByCode,
  getLocalizedAcFiches,
  getLocalizedBut3Blocks,
  getLocalizedCompetenceBlocks,
  getLocalizedCompetenceBlocksForAcCodes,
  getLocalizedProjectsForAc,
  getLocalizedProjectsForCompetenceBlock,
  getLocalizedProjectsForTool,
  getLocalizedToolTags,
} from '../data/localized';
import type {
  CompetenceFilterLevel,
  CompetenceFilterName,
  GoCompetencesOptions,
  GoProjectsOptions,
} from '../hooks/usePortfolioRoute';
import type {
  AcFiche,
  CompetenceName,
  CompetenceSectionTab,
  ProjectCategory,
} from '../types/portfolio';

export interface CompetencesPageProps {
  competenceFilter: CompetenceFilterName;
  levelFilter: CompetenceFilterLevel;
  activeBlockId: string | null;
  activeSection: CompetenceSectionTab;
  onChangeFilters: (options: GoCompetencesOptions) => void;
  onSelectAc: (acCode: string) => void;
  onSelectProject: (projectId: string) => void;
  onGoProjects: (options?: GoProjectsOptions) => void;
}

const COMPETENCE_META: {
  name: CompetenceName;
  taglineFr: string;
  taglineEn: string;
  but3TargetFr: string;
  but3TargetEn: string;
  icon: React.ReactNode;
}[] = [
  {
    name: 'Concevoir',
    taglineFr: 'SysML, KiCad PCB, Fusion 360 & Dérisquage',
    taglineEn: 'SysML, KiCad PCB, Fusion 360 & De-risking',
    but3TargetFr: 'BUT 1 & 2 validés · Cible BUT 3 : Niv. 3',
    but3TargetEn: 'BUT 1 & 2 validated · BUT 3 target: Lvl. 3',
    icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Vérifier',
    taglineFr: 'Protocoles d’essais, Bode, GCF 64 kVA & FDI',
    taglineEn: 'Test protocols, Bode, 64 kVA GCF & FDI',
    but3TargetFr: 'BUT 1 & 2 validés · Cible BUT 3 : Niv. 3',
    but3TargetEn: 'BUT 1 & 2 validated · BUT 3 target: Lvl. 3',
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Maintenir',
    taglineFr: 'Préventif BK880, Correctif, Diagnostic & LabView',
    taglineEn: 'Preventive BK880, Corrective, Diagnostics & LabView',
    but3TargetFr: 'BUT 2 validé · Cible BUT 3 : Niv. 2',
    but3TargetEn: 'BUT 2 validated · BUT 3 target: Lvl. 2',
    icon: <Wrench className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Intégrer',
    taglineFr: 'Implantation coffret, Câblage & Mise en service',
    taglineEn: 'Enclosure assembly, Wiring & Commissioning',
    but3TargetFr: 'BUT 2 validé · Cible BUT 3 : Niv. 2',
    but3TargetEn: 'BUT 2 validated · BUT 3 target: Lvl. 2',
    icon: <Layers className="h-4 w-4" aria-hidden="true" />,
  },
];

function getShortCategoryBadgeClass(category: ProjectCategory): string {
  switch (category) {
    case 'sae':
      return 'border-white/20 bg-white/[0.08] text-white/90';
    case 'naval':
      return 'border-[#e2c08a]/45 bg-[#d57a2a]/20 text-[#e2c08a]';
    case 'perso':
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300';
  }
}

export const CompetencesPage: React.FC<CompetencesPageProps> = ({
  competenceFilter,
  levelFilter,
  activeBlockId,
  activeSection,
  onChangeFilters,
  onSelectAc,
  onSelectProject,
  onGoProjects,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].competencesPage;

  const competenceBlocks = useMemo(
    () => getLocalizedCompetenceBlocks(lang),
    [lang]
  );
  const but3Blocks = useMemo(() => getLocalizedBut3Blocks(lang), [lang]);
  const acFiches = useMemo(() => getLocalizedAcFiches(lang), [lang]);
  const toolTags = useMemo(() => getLocalizedToolTags(lang), [lang]);

  const [selectedToolId, setSelectedToolId] = useState<string>(
    toolTags[0]?.id ?? 'kicad-pcb'
  );

  const selectedTool = useMemo(
    () => toolTags.find((tool) => tool.id === selectedToolId) ?? toolTags[0],
    [selectedToolId, toolTags]
  );

  const toolProjects = useMemo(
    () => (selectedTool ? getLocalizedProjectsForTool(selectedTool.id, lang) : []),
    [selectedTool, lang]
  );

  const toolCompetences = useMemo(
    () =>
      selectedTool
        ? getLocalizedCompetenceBlocksForAcCodes(selectedTool.acCodes, lang)
        : [],
    [selectedTool, lang]
  );

  const toolBut3Blocks = useMemo(() => {
    if (!selectedTool?.but3BlockIds?.length) return [];
    const existingIds = new Set(toolCompetences.map((b) => b.id));
    return but3Blocks.filter(
      (b) => selectedTool.but3BlockIds!.includes(b.id) && !existingIds.has(b.id)
    );
  }, [selectedTool, but3Blocks, toolCompetences]);

  useEffect(() => {
    if (!activeBlockId) {
      return;
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`block-${activeBlockId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [activeBlockId]);

  const levelOptions: { value: CompetenceFilterLevel; label: string }[] = [
    { value: 'all', label: t.levelAll },
    { value: 'BUT1', label: t.levelBut1 },
    { value: 'BUT2', label: t.levelBut2 },
    { value: 'BUT3', label: t.levelBut3 },
  ];

  const competenceStats = useMemo(() => {
    return COMPETENCE_META.map((meta) => {
      const validatedAcs = acFiches.filter(
        (ac) => ac.competenceName === meta.name && ac.status === 'validated'
      );
      const scored = validatedAcs.filter(
        (ac): ac is typeof ac & { evaluation: number } => ac.evaluation !== null
      );
      const avg =
        scored.length > 0
          ? Math.round(
              scored.reduce((acc, item) => acc + item.evaluation, 0) /
                scored.length
            )
          : 0;
      const but3Count =
        but3Blocks.find((b) => b.competence === meta.name)?.acTargets.length ??
        0;
      return {
        ...meta,
        displayName: getCompetenceDisplayName(meta.name, lang),
        tagline: lang === 'en' ? meta.taglineEn : meta.taglineFr,
        but3Target: lang === 'en' ? meta.but3TargetEn : meta.but3TargetFr,
        validatedCount: validatedAcs.length,
        avgScore: avg,
        but3Count,
      };
    });
  }, [acFiches, but3Blocks, lang]);

  const filteredValidatedBlocks = useMemo(() => {
    if (levelFilter === 'BUT3') {
      return [];
    }
    return competenceBlocks.filter((block) => {
      const matchComp =
        competenceFilter === 'all' || block.competence === competenceFilter;
      const matchLevel =
        levelFilter === 'all' || block.butLevel === levelFilter;
      return matchComp && matchLevel;
    });
  }, [competenceBlocks, competenceFilter, levelFilter]);

  const filteredBut3Blocks = useMemo(() => {
    if (levelFilter === 'BUT1' || levelFilter === 'BUT2') {
      return [];
    }
    return but3Blocks.filter(
      (block) =>
        competenceFilter === 'all' || block.competence === competenceFilter
    );
  }, [but3Blocks, competenceFilter, levelFilter]);

  const showBlocksCase = activeSection === 'all' || activeSection === 'blocks';
  const showToolsCase = activeSection === 'all' || activeSection === 'tools';

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* ============================================================
          EN-TÊTE & SÉLECTEUR 2 CASES (10 BLOCS COMPÉTENCES / OUTILS PRO)
      ============================================================ */}
      <Reveal>
        <section
          aria-labelledby="competences-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="micro-label text-[#e2c08a]">{t.eyebrow}</p>
              <h1
                id="competences-page-title"
                className="section-h2 mt-2 text-white"
              >
                {t.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                {t.descPrefix}
                <strong className="font-medium text-white">
                  {t.descBlocksStrong}
                </strong>
                {t.descMiddle}
                <strong className="font-medium text-white">
                  {t.descToolsStrong}
                </strong>
                {t.descSuffix}
              </p>
            </div>

            {/* Sélecteur 2 cases */}
            <div
              role="group"
              aria-label={t.title}
              className="inline-flex shrink-0 flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.03] p-1.5 sm:rounded-full"
            >
              <button
                type="button"
                onClick={() =>
                  onChangeFilters({
                    competence: competenceFilter,
                    level: levelFilter,
                    section: 'all',
                  })
                }
                aria-pressed={activeSection === 'all'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeSection === 'all'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.tabAll}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeFilters({
                    competence: competenceFilter,
                    level: levelFilter,
                    section: 'blocks',
                  })
                }
                aria-pressed={activeSection === 'blocks'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeSection === 'blocks'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.tabBlocks}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeFilters({
                    competence: competenceFilter,
                    level: levelFilter,
                    section: 'tools',
                  })
                }
                aria-pressed={activeSection === 'tools'}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  activeSection === 'tools'
                    ? 'pill-active'
                    : 'text-[#bcb6ad] hover:text-white'
                }`}
              >
                {t.tabTools} ({toolTags.length})
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3.5 py-1.5 text-xs font-medium text-[#e2c08a]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.validatedBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#bcb6ad]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.inProgressBadge}</span>
              </span>
            </div>

            <span className="text-xs text-[#bcb6ad]">
              {t.chainLabel}{' '}
              <strong className="font-medium text-white">{t.chainValue}</strong>
            </span>
          </div>
        </section>
      </Reveal>

      {/* ============================================================
          CASE 01 · LES 10 BLOCS DE NIVEAUX DE COMPÉTENCE
      ============================================================ */}
      {showBlocksCase && (
        <div className="flex flex-col gap-10">
          {/* Tableau de bord des 4 compétences + filtres */}
          <Reveal delay={40}>
            <section
              aria-labelledby="case-01-title"
              className="svc-plaque p-6 sm:p-10 lg:p-12"
            >
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="micro-label text-[#e2c08a]">{t.case01Eyebrow}</p>
                  <h2
                    id="case-01-title"
                    className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {t.case01Title}
                  </h2>
                </div>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs text-[#bcb6ad]">
                  {filteredValidatedBlocks.length + filteredBut3Blocks.length}{' '}
                  {t.blocksShownSuffix}
                </span>
              </div>

              {/* 4 cartes de synthèse des compétences GEII */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {competenceStats.map((stat) => {
                  const isActive = competenceFilter === stat.name;
                  return (
                    <button
                      key={stat.name}
                      type="button"
                      onClick={() =>
                        onChangeFilters({
                          competence: isActive ? 'all' : stat.name,
                          level: levelFilter,
                          section: activeSection,
                        })
                      }
                      className={`glass group flex flex-col justify-between rounded-3xl p-5 text-left transition-all ${
                        isActive
                          ? 'plaque-ring border-[#e2c08a] bg-white/[0.08]'
                          : 'hover:border-white/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2c08a]/35 bg-[#d57a2a]/15 text-[#e2c08a]">
                            {stat.icon}
                          </span>
                          <span className="font-display text-sm font-semibold text-[#e2c08a]">
                            {stat.validatedCount} AC · ~{stat.avgScore} %
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-medium text-white group-hover:text-[#e2c08a]">
                          {stat.displayName}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#bcb6ad]">
                          {stat.tagline}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-white/10 pt-3">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${stat.avgScore}%`,
                              background:
                                'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
                            }}
                          />
                        </div>
                        <p className="mt-2 text-[11px] text-[#928b81]">
                          {stat.but3Target}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Barre de filtres croisés Compétence × Niveau */}
              <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="micro-label mr-1 text-[0.65rem]">
                    {t.competenceFilterLabel}
                  </span>
                  {(
                    [
                      'all',
                      'Concevoir',
                      'Vérifier',
                      'Maintenir',
                      'Intégrer',
                    ] as const
                  ).map((comp) => {
                    const selected = competenceFilter === comp;
                    return (
                      <button
                        key={comp}
                        type="button"
                        onClick={() =>
                          onChangeFilters({
                            competence: comp,
                            level: levelFilter,
                            section: activeSection,
                          })
                        }
                        aria-pressed={selected}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                          selected
                            ? 'pill-active'
                            : 'border-white/15 bg-white/[0.04] text-[#bcb6ad] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {comp === 'all'
                          ? t.allFem
                          : getCompetenceDisplayName(comp, lang)}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="micro-label mr-1 text-[0.65rem]">
                    {t.levelFilterLabel}
                  </span>
                  {levelOptions.map((opt) => {
                    const selected = levelFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          onChangeFilters({
                            competence: competenceFilter,
                            level: opt.value,
                            section: activeSection,
                          })
                        }
                        aria-pressed={selected}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                          selected
                            ? 'pill-active-gold'
                            : 'border-white/15 bg-white/[0.04] text-[#bcb6ad] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </Reveal>

          {/* 6 Blocs validés (01 à 06 sur 10) */}
          {filteredValidatedBlocks.length > 0 && (
            <section
              aria-labelledby="validated-blocks-title"
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 px-1">
                <div>
                  <p className="micro-label text-[#e2c08a]">
                    {t.validatedBlocksEyebrow}
                  </p>
                  <h2
                    id="validated-blocks-title"
                    className="font-display text-2xl font-medium text-white sm:text-3xl"
                  >
                    {t.validatedBlocksTitle}
                  </h2>
                </div>
                <span className="text-xs text-[#bcb6ad]">
                  {filteredValidatedBlocks.length}{' '}
                  {filteredValidatedBlocks.length > 1
                    ? t.validatedBlockPlural
                    : t.validatedBlockSingular}
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {filteredValidatedBlocks.map((block, bIdx) => {
                  const blockNumber =
                    competenceBlocks.findIndex((b) => b.id === block.id) + 1;
                  const blockAcs = block.acCodes
                    .map((code) => getLocalizedAcByCode(code, lang))
                    .filter((ac): ac is AcFiche => Boolean(ac));
                  const blockProjects = getLocalizedProjectsForCompetenceBlock(
                    block.id,
                    lang
                  );
                  const isTargetBlock = activeBlockId === block.id;

                  return (
                    <Reveal key={block.id} delay={bIdx * 40}>
                      <article
                        id={`block-${block.id}`}
                        className={`glass scroll-mt-28 rounded-[36px] p-6 sm:p-8 lg:p-10 ${
                          block.highlightRing ? 'plaque-ring' : ''
                        } ${
                          isTargetBlock
                            ? 'ring-2 ring-[#e2c08a]/80 shadow-[0_0_40px_-14px_rgba(226,192,138,0.55)]'
                            : ''
                        }`}
                      >
                        {/* En-tête du bloc */}
                        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-0.5 font-display text-xs font-semibold text-white">
                                {t.blockPrefix} 0{blockNumber} / 10
                              </span>
                              <span className="rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3 py-0.5 text-xs font-medium text-[#e2c08a]">
                                {block.butLevel} {t.validatedSuffix}
                              </span>
                              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-xs text-[#bcb6ad]">
                                {t.rangeLabel} {block.evalRange}
                              </span>
                            </div>
                            <h3 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                              {block.title}
                            </h3>
                            <p className="mt-1 max-w-3xl text-sm text-[#bcb6ad]">
                              {block.subtitle}
                            </p>
                          </div>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>
                              {blockAcs.length} {t.acSheetsSuffix}
                            </span>
                          </span>
                        </div>

                        {/* Bandeau Projets rattachés à ce bloc de compétence */}
                        <div className="mb-6 rounded-2xl border border-white/12 bg-black/35 p-4">
                          <div className="mb-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {t.attachedProjectsLabel} (
                                {blockProjects.length})
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {blockProjects.map((project) => (
                              <button
                                key={project.id}
                                type="button"
                                onClick={() => onSelectProject(project.id)}
                                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white transition-colors hover:border-[#e2c08a] hover:bg-white/[0.08]"
                              >
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${getShortCategoryBadgeClass(
                                    project.category
                                  )}`}
                                >
                                  {getCategoryLabel(
                                    project.category,
                                    lang,
                                    'short'
                                  )}
                                </span>
                                <span className="font-medium group-hover:text-[#e2c08a]">
                                  {project.indexLabel} · {project.title}
                                </span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 text-[#bcb6ad] group-hover:text-[#e2c08a]"
                                  aria-hidden="true"
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Liste des Apprentissages Critiques (AC) du bloc */}
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                          {blockAcs.map((ac) => {
                            const linkedProjects = getLocalizedProjectsForAc(
                              ac.code,
                              lang
                            );
                            return (
                              <div
                                key={ac.code}
                                className="flex flex-col justify-between gap-4 rounded-3xl border border-white/12 bg-black/40 p-5 transition-colors hover:border-[#e2c08a]/45"
                              >
                                <div>
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      <span className="rounded-full border border-[#e2c08a]/50 bg-[#d57a2a]/20 px-3 py-0.5 font-display text-xs font-semibold text-[#e2c08a]">
                                        {ac.code}
                                      </span>
                                      <span className="text-[11px] uppercase tracking-[0.12em] text-[#928b81]">
                                        {ac.traces.length}{' '}
                                        {ac.traces.length > 1
                                          ? t.tracePlural
                                          : t.traceSingular}
                                      </span>
                                    </div>
                                    <span className="font-display text-sm font-semibold text-[#e2c08a]">
                                      {ac.evaluationDisplay}
                                    </span>
                                  </div>

                                  <h4 className="mt-3 font-display text-base font-medium leading-snug text-white sm:text-lg">
                                    {ac.title}
                                  </h4>

                                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      whileInView={{
                                        width: `${ac.evaluation}%`,
                                      }}
                                      viewport={{ once: true, amount: 0.4 }}
                                      transition={{
                                        duration: 0.75,
                                        ease: [0.16, 0.84, 0.3, 1],
                                      }}
                                      className="h-full rounded-full"
                                      style={{
                                        background:
                                          'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
                                      }}
                                    />
                                  </div>

                                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#bcb6ad] sm:text-[0.82rem]">
                                    {ac.justification}
                                  </p>
                                </div>

                                <div className="flex flex-col gap-3 border-t border-white/10 pt-3.5">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[11px] text-[#928b81]">
                                      {t.projectProofsLabel}
                                    </span>
                                    {linkedProjects.map((project) => (
                                      <button
                                        key={project.id}
                                        type="button"
                                        onClick={() =>
                                          onSelectProject(project.id)
                                        }
                                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/90 transition-colors hover:border-[#e2c08a] hover:text-[#e2c08a]"
                                      >
                                        <span className="max-w-[180px] truncate">
                                          {project.indexLabel} · {project.title}
                                        </span>
                                      </button>
                                    ))}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => onSelectAc(ac.code)}
                                    className="btn-pill btn-pill-solid w-full justify-between px-4 py-2 text-xs sm:text-sm"
                                  >
                                    <span>
                                      {t.openAcSheet} {ac.code}
                                    </span>
                                    <ArrowUpRight
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4 Blocs BUT 3 (07 à 10 sur 10) */}
          {filteredBut3Blocks.length > 0 && (
            <Reveal delay={70}>
              <section
                aria-labelledby="but3-projection-title"
                className="svc-plaque p-6 sm:p-10 lg:p-12"
              >
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <Compass
                        className="h-4 w-4 text-[#bcb6ad]"
                        aria-hidden="true"
                      />
                      <p className="micro-label text-[#bcb6ad]">
                        {t.but3Eyebrow}
                      </p>
                    </div>
                    <h2
                      id="but3-projection-title"
                      className="section-h2 mt-2 text-white"
                    >
                      {t.but3Title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                      {t.but3Desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#bcb6ad]/45 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#bcb6ad]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.but3Badge}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {filteredBut3Blocks.map((block) => {
                    const blockNumber =
                      6 + but3Blocks.findIndex((b) => b.id === block.id) + 1;
                    const blockProjects = getLocalizedProjectsForCompetenceBlock(
                      block.id,
                      lang
                    );
                    return (
                      <article
                        key={block.id}
                        id={`block-${block.id}`}
                        className="but3-dashed scroll-mt-28 flex flex-col justify-between gap-4 rounded-3xl p-5 sm:p-6"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="rounded-full border border-white/20 bg-white/[0.05] px-2.5 py-0.5 font-display text-[11px] font-semibold text-white">
                                {t.blockPrefix}{' '}
                                {String(blockNumber).padStart(2, '0')} / 10
                              </span>
                              <span className="rounded-full border border-dashed border-[#bcb6ad]/45 bg-white/[0.03] px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#bcb6ad]">
                                {t.but3InProgress}
                              </span>
                            </div>
                            <span className="font-display text-xs font-medium text-[#928b81]">
                              {t.targetLevelPrefix} {block.levelNumber}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-medium text-white">
                            {block.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#bcb6ad]">
                            {block.subtitle}
                          </p>

                          {blockProjects.length > 0 ? (
                            <div className="mt-3 rounded-2xl border border-white/10 bg-black/25 p-3">
                              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e2c08a]">
                                <Layers className="h-3 w-3" aria-hidden="true" />
                                <span>
                                  {t.but3AttachedProjectsLabel} (
                                  {blockProjects.length})
                                </span>
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {blockProjects.map((project) => (
                                  <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => onSelectProject(project.id)}
                                    className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white transition-colors hover:border-[#e2c08a] hover:bg-white/[0.08]"
                                  >
                                    <span
                                      className={`rounded-full border px-1.5 py-0.5 text-[9px] font-medium uppercase ${getShortCategoryBadgeClass(
                                        project.category
                                      )}`}
                                    >
                                      {getCategoryLabel(
                                        project.category,
                                        lang,
                                        'short'
                                      )}
                                    </span>
                                    <span className="max-w-[190px] truncate font-medium group-hover:text-[#e2c08a]">
                                      {project.indexLabel} · {project.title}
                                    </span>
                                    <ArrowUpRight
                                      className="h-3 w-3 text-[#bcb6ad] group-hover:text-[#e2c08a]"
                                      aria-hidden="true"
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-[#928b81]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              <span>{t.but3ProjectsSoon}</span>
                            </p>
                          )}
                        </div>

                        <ul className="space-y-2.5 border-t border-white/10 pt-4">
                          {block.acTargets.map((target) => {
                            const matchedAc = acFiches.find(
                              (a) => a.code === target.code
                            );
                            if (matchedAc) {
                              return (
                                <li key={target.code}>
                                  <button
                                    type="button"
                                    onClick={() => onSelectAc(target.code)}
                                    className="group flex w-full flex-col gap-2 rounded-2xl border border-[#e2c08a]/35 bg-black/35 px-3.5 py-3 text-left transition-colors hover:border-[#e2c08a] hover:bg-white/[0.06]"
                                  >
                                    <div className="flex w-full items-center justify-between gap-2">
                                      <span className="rounded-full border border-[#e2c08a]/50 bg-[#d57a2a]/20 px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#e2c08a]">
                                        {target.code}
                                      </span>
                                      <span className="font-display text-xs font-semibold text-[#e2c08a]">
                                        {matchedAc.evaluationDisplay}
                                      </span>
                                    </div>
                                    <span className="text-xs leading-relaxed text-white/90 group-hover:text-white">
                                      {target.title}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#e2c08a]">
                                      <span>
                                        {t.openAcSheet} {target.code}
                                      </span>
                                      <ArrowUpRight
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    </span>
                                  </button>
                                </li>
                              );
                            }
                            return (
                              <li
                                key={target.code}
                                className="flex items-start justify-between gap-3 rounded-2xl border border-dashed border-white/15 bg-black/25 px-3.5 py-2.5"
                              >
                                <div className="flex items-start gap-3">
                                  <span className="shrink-0 rounded-full border border-[#bcb6ad]/35 bg-white/[0.04] px-2.5 py-0.5 font-display text-[11px] font-medium text-[#bcb6ad]">
                                    {target.code}
                                  </span>
                                  <span className="text-xs leading-relaxed text-[#bcb6ad]">
                                    {target.title}
                                  </span>
                                </div>
                                <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#928b81]">
                                  {t.but3AcPending}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </section>
            </Reveal>
          )}
        </div>
      )}

      {/* ============================================================
          CASE 02 · OUTILS PRO (RATTACHÉS AUX PROJETS)
      ============================================================ */}
      {showToolsCase && (
        <Reveal delay={90}>
          <section
            id="case-outils-pro"
            aria-labelledby="case-02-title"
            className="svc-plaque plaque-ring p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="micro-label text-[#e2c08a]">{t.case02Eyebrow}</p>
                <h2
                  id="case-02-title"
                  className="section-h2 mt-2 text-white"
                >
                  {t.case02Title}
                </h2>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                  {t.case02Desc}
                </p>
              </div>
              <span className="rounded-full border border-[#e2c08a]/35 bg-[#d57a2a]/12 px-3.5 py-1 text-xs font-medium text-[#e2c08a]">
                {toolTags.length} {t.toolsCountSuffix}
              </span>
            </div>

            {/* Pilules cliquables des Outils Pro */}
            <div
              role="tablist"
              aria-label={t.case02Title}
              className="flex flex-wrap gap-2"
            >
              {toolTags.map((tool) => {
                const isSelected = tool.id === selectedTool?.id;
                const count = getLocalizedProjectsForTool(tool.id, lang).length;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedToolId(tool.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                      isSelected
                        ? 'pill-active'
                        : 'border-white/15 bg-white/[0.04] text-[#bcb6ad] hover:border-white/35 hover:text-white'
                    }`}
                  >
                    <Wrench
                      className={`h-3.5 w-3.5 ${
                        isSelected ? 'text-[#d57a2a]' : 'text-[#e2c08a]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tool.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                        isSelected
                          ? 'bg-black/15 text-current'
                          : 'bg-white/[0.08] text-[#bcb6ad]'
                      }`}
                    >
                      {count > 0
                        ? count
                        : tool.but3BlockIds?.length
                        ? t.toolBut3Badge
                        : 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Panneau dynamique de l'outil sélectionné */}
            {selectedTool && (
              <div
                role="tabpanel"
                aria-label={selectedTool.label}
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

                  {toolProjects.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onGoProjects({ toolId: selectedTool.id })}
                      className="btn-pill btn-pill-solid shrink-0 text-xs sm:text-sm"
                    >
                      <span>{t.filterInProjects}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Projets rattachés */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.toolProjectsLabel} ({toolProjects.length})
                      </span>
                    </div>
                    {toolProjects.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {toolProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => onSelectProject(project.id)}
                            className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-[#e2c08a]/60 hover:bg-white/[0.07]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase ${getShortCategoryBadgeClass(
                                    project.category
                                  )}`}
                                >
                                  {getCategoryLabel(
                                    project.category,
                                    lang,
                                    'short'
                                  )}
                                </span>
                                <p className="truncate text-xs font-medium text-white group-hover:text-[#e2c08a] sm:text-sm">
                                  {project.indexLabel} · {project.title}
                                </p>
                              </div>
                              <p className="mt-0.5 truncate text-[11px] text-[#928b81]">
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
                    ) : (
                      <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4">
                        <span className="inline-block rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#e2c08a]">
                          {t.toolBut3Badge}
                        </span>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                          {selectedTool.usageNote ?? t.toolNoProjectFallback}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Compétences associées à cet outil */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.toolCompetencesLabel} (
                        {toolCompetences.length + toolBut3Blocks.length})
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {toolCompetences.map((block) => (
                        <button
                          key={block.id}
                          type="button"
                          onClick={() =>
                            onChangeFilters({
                              competence: block.competence,
                              level: block.butLevel,
                              blockId: block.id,
                              section: 'blocks',
                            })
                          }
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-[#e2c08a]/60 hover:bg-white/[0.07]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2 py-0.5 text-[11px] font-medium text-[#e2c08a]">
                                {block.title}
                              </span>
                              <span className="text-[11px] text-[#928b81]">
                                {block.butLevel} · {block.acCodes.length}{' '}
                                {t.acCountSuffix}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-white/90 group-hover:text-white">
                              {block.subtitle}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#bcb6ad] group-hover:text-[#e2c08a]"
                            aria-hidden="true"
                          />
                        </button>
                      ))}

                      {toolBut3Blocks.map((block) => (
                        <button
                          key={block.id}
                          type="button"
                          onClick={() =>
                            onChangeFilters({
                              competence: block.competence,
                              level: 'BUT3',
                              blockId: block.id,
                              section: 'blocks',
                            })
                          }
                          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-3.5 py-2.5 text-left transition-colors hover:border-[#e2c08a]/60 hover:bg-white/[0.06]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="rounded-full border border-white/25 bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-white/90">
                                {block.title}
                              </span>
                              <span className="text-[11px] text-[#928b81]">
                                {t.but3InProgress} · {block.acTargets.length}{' '}
                                {t.acCountSuffix}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-[#bcb6ad] group-hover:text-white">
                              {block.subtitle}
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
      )}
    </div>
  );
};
