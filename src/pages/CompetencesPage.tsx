import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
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
import {
  AC_FICHES,
  BUT3_BLOCKS,
  COMPETENCE_BLOCKS,
} from '../data/competences';
import { getAcByCode, getProjectsForAc } from '../data/relations';
import type {
  CompetenceFilterLevel,
  CompetenceFilterName,
  GoCompetencesOptions,
} from '../hooks/usePortfolioRoute';
import type { AcFiche, CompetenceName } from '../types/portfolio';

export interface CompetencesPageProps {
  competenceFilter: CompetenceFilterName;
  levelFilter: CompetenceFilterLevel;
  onChangeFilters: (options: GoCompetencesOptions) => void;
  onSelectAc: (acCode: string) => void;
  onSelectProject: (projectId: string) => void;
}

const COMPETENCE_META: {
  name: CompetenceName;
  tagline: string;
  but3Target: string;
  icon: React.ReactNode;
}[] = [
  {
    name: 'Concevoir',
    tagline: 'SysML, KiCad PCB, CAO 3D & Dérisquage',
    but3Target: 'BUT 1 & 2 validés · Cible BUT 3 : Niv. 3',
    icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Vérifier',
    tagline: 'Protocoles d’essais, Bode, GCF 64 kVA & FDI',
    but3Target: 'BUT 1 & 2 validés · Cible BUT 3 : Niv. 3',
    icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Maintenir',
    tagline: 'Préventif BK880, Correctif, Diagnostic & LabView',
    but3Target: 'BUT 2 validé · Cible BUT 3 : Niv. 2',
    icon: <Wrench className="h-4 w-4" aria-hidden="true" />,
  },
  {
    name: 'Intégrer',
    tagline: 'Implantation coffret, Câblage & Mise en service',
    but3Target: 'BUT 2 validé · Cible BUT 3 : Niv. 2',
    icon: <Layers className="h-4 w-4" aria-hidden="true" />,
  },
];

const LEVEL_OPTIONS: { value: CompetenceFilterLevel; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'BUT1', label: 'BUT1 Validé' },
  { value: 'BUT2', label: 'BUT2 Validé' },
  { value: 'BUT3', label: 'BUT3 En cours' },
];

export const CompetencesPage: React.FC<CompetencesPageProps> = ({
  competenceFilter,
  levelFilter,
  onChangeFilters,
  onSelectAc,
  onSelectProject,
}) => {
  const competenceStats = useMemo(() => {
    return COMPETENCE_META.map((meta) => {
      const acs = AC_FICHES.filter((ac) => ac.competenceName === meta.name);
      const avg =
        acs.length > 0
          ? Math.round(
              acs.reduce((acc, item) => acc + item.evaluation, 0) / acs.length
            )
          : 0;
      const but3Count =
        BUT3_BLOCKS.find((b) => b.competence === meta.name)?.acTargets.length ??
        0;
      return {
        ...meta,
        validatedCount: acs.length,
        avgScore: avg,
        but3Count,
      };
    });
  }, []);

  const filteredValidatedBlocks = useMemo(() => {
    if (levelFilter === 'BUT3') {
      return [];
    }
    return COMPETENCE_BLOCKS.filter((block) => {
      const matchComp =
        competenceFilter === 'all' || block.competence === competenceFilter;
      const matchLevel =
        levelFilter === 'all' || block.butLevel === levelFilter;
      return matchComp && matchLevel;
    });
  }, [competenceFilter, levelFilter]);

  const filteredBut3Blocks = useMemo(() => {
    if (levelFilter === 'BUT1' || levelFilter === 'BUT2') {
      return [];
    }
    return BUT3_BLOCKS.filter(
      (block) =>
        competenceFilter === 'all' || block.competence === competenceFilter
    );
  }, [competenceFilter, levelFilter]);

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* ============================================================
          TABLEAU DE BORD DES 4 COMPÉTENCES GEII + FILTRES CROISÉS
      ============================================================ */}
      <Reveal>
        <section
          aria-labelledby="competences-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="micro-label text-[#e2c08a]">
                RUBRIQUE 03 · CŒUR DU PORTFOLIO BUT GEII (PARCOURS AII)
              </p>
              <h1
                id="competences-page-title"
                className="section-h2 mt-2 text-white"
              >
                Référentiel de Compétences &amp; 16 Fiches AC
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                Conformité complète IUT de Toulon : chaque Apprentissage
                Critique (AC) relie ses traces et preuves terrain, les projets
                associés, une auto-évaluation justifiée et des axes
                d’amélioration concrets.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3.5 py-1.5 text-xs font-medium text-[#e2c08a]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>16 AC validés (BUT 1 &amp; 2)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#bcb6ad]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>12 AC visés (BUT 3 · 2026–2027)</span>
              </span>
            </div>
          </div>

          {/* 4 cartes de synthèse des compétences GEII (cliquables pour filtrer) */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

                    <h2 className="mt-4 font-display text-xl font-medium text-white group-hover:text-[#e2c08a]">
                      {stat.name}
                    </h2>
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
            {/* Filtre par compétence */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="micro-label mr-1 text-[0.65rem]">
                Compétence :
              </span>
              {(['all', 'Concevoir', 'Vérifier', 'Maintenir', 'Intégrer'] as const).map(
                (comp) => {
                  const selected = competenceFilter === comp;
                  return (
                    <button
                      key={comp}
                      type="button"
                      onClick={() =>
                        onChangeFilters({
                          competence: comp,
                          level: levelFilter,
                        })
                      }
                      aria-pressed={selected}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        selected
                          ? 'border-white bg-white text-[#070504]'
                          : 'border-white/15 bg-white/[0.04] text-[#bcb6ad] hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {comp === 'all' ? 'Toutes' : comp}
                    </button>
                  );
                }
              )}
            </div>

            {/* Filtre par niveau */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="micro-label mr-1 text-[0.65rem]">Niveau :</span>
              {LEVEL_OPTIONS.map((opt) => {
                const selected = levelFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      onChangeFilters({
                        competence: competenceFilter,
                        level: opt.value,
                      })
                    }
                    aria-pressed={selected}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      selected
                        ? 'border-[#e2c08a] bg-[#e2c08a] text-[#070504]'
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

      {/* ============================================================
          SECTION BLOCS VALIDÉS (BUT1 & BUT2 — 6 BLOCS, 16 FICHES AC)
      ============================================================ */}
      {filteredValidatedBlocks.length > 0 && (
        <section
          aria-labelledby="validated-blocks-title"
          className="flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 px-1">
            <div>
              <p className="micro-label text-[#e2c08a]">
                BLOCS VALIDÉS · BUT 1 &amp; BUT 2 GEII
              </p>
              <h2
                id="validated-blocks-title"
                className="font-display text-2xl font-medium text-white sm:text-3xl"
              >
                Compétences acquises &amp; preuves documentées
              </h2>
            </div>
            <span className="text-xs text-[#bcb6ad]">
              {filteredValidatedBlocks.length} bloc
              {filteredValidatedBlocks.length > 1 ? 's' : ''} affiché
              {filteredValidatedBlocks.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex flex-col gap-6">
            {filteredValidatedBlocks.map((block, bIdx) => {
              const blockAcs = block.acCodes
                .map((code) => getAcByCode(code))
                .filter((ac): ac is AcFiche => Boolean(ac));

              return (
                <Reveal key={block.id} delay={bIdx * 50}>
                  <article
                    className={`glass rounded-[36px] p-6 sm:p-8 lg:p-10 ${
                      block.highlightRing ? 'plaque-ring' : ''
                    }`}
                  >
                    {/* En-tête du bloc */}
                    <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3 py-0.5 text-xs font-medium text-[#e2c08a]">
                            {block.butLevel} Validé
                          </span>
                          <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-xs text-[#bcb6ad]">
                            Plage : {block.evalRange}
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
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{blockAcs.length} Fiches AC</span>
                      </span>
                    </div>

                    {/* Liste des Fiches AC du bloc */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      {blockAcs.map((ac) => {
                        const linkedProjects = getProjectsForAc(ac.code);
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
                                    {ac.traces.length} trace
                                    {ac.traces.length > 1 ? 's' : ''}
                                  </span>
                                </div>
                                <span className="font-display text-sm font-semibold text-[#e2c08a]">
                                  {ac.evaluationDisplay}
                                </span>
                              </div>

                              <h4 className="mt-3 font-display text-base font-medium leading-snug text-white sm:text-lg">
                                {ac.title}
                              </h4>

                              {/* Jauge animée */}
                              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${ac.evaluation}%` }}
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

                              {/* Extrait de justification */}
                              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#bcb6ad] sm:text-[0.82rem]">
                                {ac.justification}
                              </p>
                            </div>

                            {/* Projets liés cliquables + CTA Ouvrir la fiche AC */}
                            <div className="flex flex-col gap-3 border-t border-white/10 pt-3.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] text-[#928b81]">
                                  Projets liés :
                                </span>
                                {linkedProjects.map((project) => (
                                  <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => onSelectProject(project.id)}
                                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/90 transition-colors hover:border-[#e2c08a] hover:text-[#e2c08a]"
                                  >
                                    <span className="truncate max-w-[180px]">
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
                                <span>Ouvrir la fiche AC {ac.code}</span>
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

      {/* ============================================================
          SECTION PROJECTION BUT 3 — PARCOURS AII (2026–2027)
      ============================================================ */}
      {filteredBut3Blocks.length > 0 && (
        <Reveal delay={80}>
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
                    PROJECTION BUT 3 · PARCOURS AII (2026–2027)
                  </p>
                </div>
                <h2
                  id="but3-projection-title"
                  className="section-h2 mt-2 text-white"
                >
                  Projection BUT 3 — En cours d’acquisition
                </h2>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#bcb6ad] sm:text-sm">
                  Objectifs terminaux du diplôme BUT GEII parcours Automatisme
                  et Informatique Industrielle, en cours de consolidation à
                  l’IUT de Toulon et chez Naval Group (Département 2EA).
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#bcb6ad]/45 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#bcb6ad]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AC visés · Preuves à venir</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {filteredBut3Blocks.map((block) => (
                <article
                  key={block.id}
                  className="but3-dashed flex flex-col justify-between gap-4 rounded-3xl p-5 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-dashed border-[#bcb6ad]/45 bg-white/[0.03] px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#bcb6ad]">
                        AC visés · Preuves à venir
                      </span>
                      <span className="font-display text-xs font-medium text-[#928b81]">
                        Niveau cible {block.levelNumber}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium text-white">
                      {block.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#bcb6ad]">
                      {block.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2.5 border-t border-white/10 pt-4">
                    {block.acTargets.map((target) => (
                      <li
                        key={target.code}
                        className="flex items-start gap-3 rounded-2xl border border-dashed border-white/15 bg-black/25 px-3.5 py-2.5"
                      >
                        <span className="shrink-0 rounded-full border border-[#bcb6ad]/35 bg-white/[0.04] px-2.5 py-0.5 font-display text-[11px] font-medium text-[#bcb6ad]">
                          {target.code}
                        </span>
                        <span className="text-xs leading-relaxed text-[#bcb6ad]">
                          {target.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </Reveal>
      )}
    </div>
  );
};
