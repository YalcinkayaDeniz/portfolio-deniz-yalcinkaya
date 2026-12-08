import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Expand,
  Layers,
  Target,
  TrendingUp,
} from 'lucide-react';
import { DiagnosticCMTSchematic } from '../components/schematics/DiagnosticCMTSchematic';
import { Reveal } from '../components/ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { UI_TEXT, getCategoryLabel } from '../data/i18n';
import {
  getLocalizedAcByCode,
  getLocalizedAcFiches,
  getLocalizedProjectsForAc,
} from '../data/localized';
import type { AcFiche, ProjectImage } from '../types/portfolio';

export interface AcDetailViewProps {
  acCode: string;
  onBackToCompetences: () => void;
  onBackToCompetenceBlock?: (ac: AcFiche) => void;
  onSelectAc: (acCode: string) => void;
  onSelectProject: (projectId: string) => void;
  onOpenLightbox: (images: ProjectImage[], initialIndex?: number) => void;
}

export const AcDetailView: React.FC<AcDetailViewProps> = ({
  acCode,
  onBackToCompetences,
  onBackToCompetenceBlock,
  onSelectAc,
  onSelectProject,
  onOpenLightbox,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].acDetail;
  const allAcs = useMemo(() => getLocalizedAcFiches(lang), [lang]);
  const ac = useMemo(() => getLocalizedAcByCode(acCode, lang), [acCode, lang]);
  const [selectedTraceId, setSelectedTraceId] = useState<string>('all');

  useEffect(() => {
    setSelectedTraceId('all');
  }, [acCode]);

  const { prevAc, nextAc } = useMemo(() => {
    const idx = allAcs.findIndex((item) => item.code === acCode);
    if (idx === -1) {
      return { prevAc: allAcs[0], nextAc: allAcs[1] };
    }
    const prev = allAcs[(idx - 1 + allAcs.length) % allAcs.length];
    const next = allAcs[(idx + 1) % allAcs.length];
    return { prevAc: prev, nextAc: next };
  }, [allAcs, acCode]);

  const linkedProjects = useMemo(
    () => (ac ? getLocalizedProjectsForAc(ac.code, lang) : []),
    [ac, lang]
  );

  if (!ac) {
    return (
      <div className="relative z-10 mx-auto max-w-[1100px] px-4 pt-32 pb-20 sm:px-8">
        <div className="svc-plaque p-8 text-center sm:p-12">
          <p className="micro-label text-[#e2c08a]">{t.notFoundEyebrow}</p>
          <h1 className="section-h2 mt-2 text-white">
            {t.notFoundTitlePrefix} ({acCode})
          </h1>
          <p className="mt-3 text-sm text-[#bcb6ad]">{t.notFoundDesc}</p>
          <button
            type="button"
            onClick={onBackToCompetences}
            className="btn-pill btn-pill-solid mt-6 text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToSkills}</span>
          </button>
        </div>
      </div>
    );
  }

  const visibleTraces =
    selectedTraceId === 'all'
      ? ac.traces
      : ac.traces.filter((tr) => tr.id === selectedTraceId);

  const hasMultiTraces = ac.traces.length > 1;

  return (
    <article className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* Barre supérieure persistante + Fil d'Ariane + Navigation AC */}
      <div className="glass sticky top-[92px] z-[120] flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToCompetences}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#070504]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToSkills}</span>
          </button>

          {/* Fil d'Ariane */}
          <nav
            aria-label="Breadcrumb"
            className="hidden items-center gap-2 text-xs text-[#bcb6ad] md:flex"
          >
            <button
              type="button"
              onClick={onBackToCompetences}
              className="hover:text-white"
            >
              {t.skillsBreadcrumb}
            </button>
            <span className="text-white/30">·</span>
            <button
              type="button"
              onClick={() =>
                onBackToCompetenceBlock
                  ? onBackToCompetenceBlock(ac)
                  : onBackToCompetences()
              }
              className="hover:text-white"
            >
              {ac.levelLabel}
            </button>
            <span className="text-white/30">·</span>
            <span className="font-display font-semibold text-[#e2c08a]">
              {ac.code}
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectAc(prevAc.code)}
            title={`${prevAc.code}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-[#bcb6ad] transition-colors hover:border-white/35 hover:text-white"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{prevAc.code}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectAc(nextAc.code)}
            title={`${nextAc.code}`}
            className="inline-flex items-center gap-1 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3 py-1.5 text-xs font-medium text-[#e2c08a] transition-colors hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]"
          >
            <span>{nextAc.code}</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* En-tête officiel Fiche AC */}
      <Reveal>
        <header className="svc-plaque p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#e2c08a]/60 bg-[#d57a2a]/20 px-3.5 py-1 font-display text-sm font-semibold tracking-wide text-[#e2c08a]">
                  {ac.code}
                </span>
                {ac.status === 'validated' ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-3 py-1 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {ac.butLevel} {t.validatedSuffix}
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#e2c08a]/50 bg-[#d57a2a]/12 px-3 py-1 text-xs font-medium text-[#e2c08a]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {ac.butLevel} · {t.inProgressSuffix}
                    </span>
                  </span>
                )}
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#bcb6ad]">
                  {ac.levelLabel}
                </span>
              </div>

              <h1 className="section-h2 mt-4 text-white">{ac.title}</h1>
            </div>

            {/* Jauge globale */}
            <div className="glass plaque-ring flex min-w-[240px] flex-col gap-2 rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="micro-label text-[0.64rem] text-[#e2c08a]">
                  {t.acquiredEval}
                </span>
                <Award className="h-4 w-4 text-[#e2c08a]" aria-hidden="true" />
              </div>
              <p className="font-display text-3xl font-semibold text-white">
                {ac.evaluationDisplay}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${ac.evaluation ?? 0}%` }}
                  transition={{ duration: 0.75, ease: [0.16, 0.84, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
                  }}
                />
              </div>
              <p className="text-[11px] text-[#bcb6ad]">{t.iutConformity}</p>
            </div>
          </div>
        </header>
      </Reveal>

      {/* ============================================================
          BLOC OBLIGATOIRE 01 · TRACES & PREUVES
      ============================================================ */}
      <Reveal delay={40}>
        <section
          aria-labelledby="ac-bloc-01"
          className="svc-plaque p-6 sm:p-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="micro-label text-[#e2c08a]">{t.bloc01Eyebrow}</p>
              <h2
                id="ac-bloc-01"
                className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
              >
                {t.bloc01Title}
              </h2>
            </div>

            {hasMultiTraces && (
              <div
                role="tablist"
                aria-label={t.bloc01Eyebrow}
                className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-white/[0.03] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTraceId === 'all'}
                  onClick={() => setSelectedTraceId('all')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedTraceId === 'all'
                      ? 'pill-active'
                      : 'text-[#bcb6ad] hover:text-white'
                  }`}
                >
                  {t.allTraces} ({ac.traces.length})
                </button>
                {ac.traces.map((trace, idx) => {
                  const isActive = selectedTraceId === trace.id;
                  return (
                    <button
                      key={trace.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTraceId(trace.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'pill-active-gold'
                          : 'text-[#bcb6ad] hover:text-white'
                      }`}
                    >
                      {t.traceLabel} {idx + 1} (
                      {trace.score !== null ? `${trace.score} %` : t.evalPending})
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            {visibleTraces.map((trace, tIdx) => (
              <div
                key={trace.id}
                className="glass plaque-ring rounded-3xl p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="micro-label text-[0.65rem] text-[#e2c08a]">
                      {trace.context}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                      {trace.label}
                    </h3>
                  </div>

                  <span className="rounded-full border border-[#e2c08a]/50 bg-[#d57a2a]/20 px-3.5 py-1 font-display text-xs font-semibold text-[#e2c08a]">
                    {t.scoreTraceLabel}{' '}
                    {hasMultiTraces ? `${tIdx + 1} ` : ''}:{' '}
                    {trace.score !== null ? `${trace.score} %` : t.evalPending}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                  {trace.description}
                </p>

                {trace.images.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {trace.images.map((img, imgIdx) => (
                      <button
                        key={`${img.src}-${imgIdx}`}
                        type="button"
                        onClick={() => onOpenLightbox(trace.images, imgIdx)}
                        aria-label={`${t.zoomProofPrefix} ${img.caption}`}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-black/50 text-left transition-all hover:border-[#e2c08a]/65"
                      >
                        <div
                          className={`keep-dark relative aspect-[16/10] w-full overflow-hidden ${
                            img.fit === 'contain' ? 'bg-white p-2.5' : ''
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                              img.fit === 'contain'
                                ? 'object-contain'
                                : 'object-cover'
                            }`}
                          />
                          <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#070504]">
                            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="p-3">
                          <p className="text-xs leading-snug text-[#bcb6ad] group-hover:text-white">
                            {img.caption}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] px-5 py-7 text-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 text-[#e2c08a]">
                      <Camera className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="font-display text-sm font-medium text-white">
                      {t.photoSlotTitle}
                    </p>
                    <p className="max-w-md text-xs leading-relaxed text-[#928b81]">
                      {t.photoSlotDesc}
                    </p>
                  </div>
                )}

                <div className="mt-4 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-xs text-[#bcb6ad]">
                  <strong className="font-medium text-[#e2c08a]">
                    {t.axisOnTrace}
                  </strong>{' '}
                  {trace.improvementAxis}
                </div>
              </div>
            ))}
          </div>

          {/* Schéma interactif AC23.03 CMT Andromède */}
          {ac.hasInteractiveSchematic === 'ac2303' && (
            <div className="mt-6">
              <DiagnosticCMTSchematic />
            </div>
          )}
        </section>
      </Reveal>

      {/* ============================================================
          BLOC OBLIGATOIRE 02 · PROJETS LIÉS
      ============================================================ */}
      <Reveal delay={60}>
        <section
          aria-labelledby="ac-bloc-02"
          className="svc-plaque p-6 sm:p-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="micro-label text-[#e2c08a]">{t.bloc02Eyebrow}</p>
              <h2
                id="ac-bloc-02"
                className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
              >
                {t.bloc02Title}
              </h2>
            </div>
            <span className="text-xs text-[#bcb6ad]">{t.bloc02Hint}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {linkedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className="glass group flex flex-col overflow-hidden rounded-3xl text-left transition-all hover:-translate-y-0.5 hover:border-[#e2c08a]/60"
              >
                <div className="keep-dark relative aspect-[16/9] w-full overflow-hidden bg-black/60">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-end bg-gradient-to-br from-emerald-950/60 via-[#0d0907] to-[#241308] p-4">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#bcb6ad]">
                        {t.noPhotoLabel}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070504]/85 via-transparent to-transparent"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-[#e2c08a] backdrop-blur-md">
                    {project.indexLabel} ·{' '}
                    {getCategoryLabel(project.category, lang, 'medium')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-medium text-white group-hover:text-[#e2c08a]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#928b81]">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#bcb6ad]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-white/90">
                    <span>{t.openCaseStudy}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#e2c08a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ============================================================
          BLOCS OBLIGATOIRES 03 & 04 · AUTO-ÉVALUATION & AXES D'AMÉLIORATION
      ============================================================ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 03 · AUTO-ÉVALUATION JUSTIFIÉE */}
        <Reveal delay={80} className="lg:col-span-6">
          <section
            aria-labelledby="ac-bloc-03"
            className="svc-plaque flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c08a]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <p className="micro-label text-[#e2c08a]">{t.bloc03Eyebrow}</p>
              </div>
              <h2
                id="ac-bloc-03"
                className="mt-2 font-display text-2xl font-medium text-white"
              >
                {t.acquiredLevelPrefix} {ac.evaluationDisplay}
              </h2>

              <div className="mt-5 glass rounded-2xl p-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-[#bcb6ad]">
                    {t.masteryLabel} ({ac.butLevel})
                  </span>
                  <span className="font-display font-semibold text-[#e2c08a]">
                    {ac.evaluationDisplay}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${ac.evaluation ?? 0}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.85,
                      ease: [0.16, 0.84, 0.3, 1],
                    }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
                    }}
                  />
                </div>
                {ac.code === 'AC22.01' && (
                  <p className="mt-2 text-[11px] text-emerald-300">
                    {t.ac2201ProgressNote}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <p className="micro-label mb-2 text-[0.64rem] text-[#e2c08a]">
                  {t.detailedJustification}
                </p>
                <p className="text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                  {ac.justification}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#928b81]">
              <span>
                {t.blockPrefix} {ac.levelLabel}
              </span>
              <span
                className={
                  ac.status === 'validated'
                    ? 'text-emerald-300'
                    : 'text-[#e2c08a]'
                }
              >
                {ac.status === 'validated'
                  ? t.statusValidated
                  : `${ac.butLevel} · ${t.inProgressSuffix}`}
              </span>
            </div>
          </section>
        </Reveal>

        {/* 04 · AXES D'AMÉLIORATION */}
        <Reveal delay={100} className="lg:col-span-6">
          <section
            aria-labelledby="ac-bloc-04"
            className="svc-plaque flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c08a]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <p className="micro-label text-[#e2c08a]">{t.bloc04Eyebrow}</p>
              </div>
              <h2
                id="ac-bloc-04"
                className="mt-2 font-display text-2xl font-medium text-white"
              >
                {t.bloc04Title}
              </h2>

              <ul className="mt-5 space-y-3">
                {ac.improvementAxes.map((axis, idx) => (
                  <li
                    key={axis}
                    className="glass flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 font-display text-xs font-semibold text-[#e2c08a]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-white/90">
                      {axis}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-4 text-xs leading-relaxed text-[#bcb6ad]">
              {t.but3GrowthBefore}
              <strong className="font-medium text-white">
                {t.but3GrowthStrong}
              </strong>
              {t.but3GrowthAfter}
            </div>
          </section>
        </Reveal>
      </div>

      {/* Navigation bas de page AC Précédent / Retour / AC Suivant */}
      <nav
        aria-label={t.frameworkBtn}
        className="glass flex flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <button
          type="button"
          onClick={() => onSelectAc(prevAc.code)}
          className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#e2c08a]/50 hover:bg-white/[0.06]"
        >
          <ArrowLeft
            className="h-4 w-4 shrink-0 text-[#e2c08a] transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="micro-label text-[0.6rem] text-[#928b81]">
              {t.prevAc}
            </p>
            <p className="truncate font-display text-sm font-medium text-white">
              {prevAc.code} · {prevAc.title}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onBackToCompetences}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#bcb6ad] transition-colors hover:text-white"
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.frameworkBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectAc(nextAc.code)}
          className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-right transition-colors hover:border-[#e2c08a]/50 hover:bg-white/[0.06]"
        >
          <div className="min-w-0">
            <p className="micro-label text-[0.6rem] text-[#928b81]">
              {t.nextAc}
            </p>
            <p className="truncate font-display text-sm font-medium text-white">
              {nextAc.code} · {nextAc.title}
            </p>
          </div>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#e2c08a] transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </nav>
    </article>
  );
};
