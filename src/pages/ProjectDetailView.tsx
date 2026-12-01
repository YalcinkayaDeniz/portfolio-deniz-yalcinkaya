import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  Layers,
  Leaf,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { DiagnosticCMTSchematic } from '../components/schematics/DiagnosticCMTSchematic';
import { Sae401ShellySchematic } from '../components/schematics/Sae401ShellySchematic';
import { SolarSynergySchematic } from '../components/schematics/SolarSynergySchematic';
import { Reveal } from '../components/ui/Reveal';
import { PROJECTS } from '../data/projects';
import {
  getAcsForProject,
  getProjectById,
  getSynergyProjects,
} from '../data/relations';
import type { ProjectCategory, ProjectImage } from '../types/portfolio';

export interface ProjectDetailViewProps {
  projectId: string;
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectAc: (acCode: string) => void;
  onGoPersoProjects: () => void;
  onOpenLightbox: (images: ProjectImage[], initialIndex?: number) => void;
}

function getCategoryLabel(category: ProjectCategory): string {
  switch (category) {
    case 'sae':
      return 'SAÉ IUT de Toulon';
    case 'naval':
      return 'Alternance Naval Group';
    case 'perso':
      return 'Projet Personnel';
  }
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  projectId,
  onBack,
  onSelectProject,
  onSelectAc,
  onGoPersoProjects,
  onOpenLightbox,
}) => {
  const project = useMemo(() => getProjectById(projectId), [projectId]);

  const { prevProject, nextProject } = useMemo(() => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) {
      return { prevProject: PROJECTS[0], nextProject: PROJECTS[1] };
    }
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    return { prevProject: prev, nextProject: next };
  }, [projectId]);

  const linkedAcs = useMemo(
    () => (project ? getAcsForProject(project.id) : []),
    [project]
  );

  const synergyProjects = useMemo(
    () => (project ? getSynergyProjects(project.id) : []),
    [project]
  );

  if (!project) {
    return (
      <div className="relative z-10 mx-auto max-w-[1100px] px-4 pt-32 pb-20 sm:px-8">
        <div className="svc-plaque p-8 text-center sm:p-12">
          <p className="micro-label text-[#e2c08a]">ÉTUDE DE CAS INTROUVABLE</p>
          <h1 className="section-h2 mt-2 text-white">
            Ce projet n’est pas disponible
          </h1>
          <p className="mt-3 text-sm text-[#bcb6ad]">
            L’identifiant demandé ne correspond à aucune réalisation enregistrée.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="btn-pill btn-pill-solid mt-6 text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour</span>
          </button>
        </div>
      </div>
    );
  }

  const totalCount = String(PROJECTS.length).padStart(2, '0');
  const heroGallery: ProjectImage[] =
    project.gallery.length > 0
      ? project.gallery
      : [
          {
            src: project.coverImage,
            alt: project.title,
            caption: `${project.title} — ${project.subtitle}`,
          },
        ];

  return (
    <article className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* Barre supérieure persistante */}
      <div className="glass sticky top-[92px] z-[120] flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#070504]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retour</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#bcb6ad]">
            <span className="font-display font-medium tracking-[0.14em] text-[#e2c08a]">
              {project.indexLabel} / {totalCount}
            </span>
            <span className="text-white/30">·</span>
            <span className="hidden sm:inline">
              {getCategoryLabel(project.category)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(nextProject.id)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3.5 py-1.5 text-xs font-medium text-[#e2c08a] transition-colors hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]"
        >
          <span className="hidden sm:inline">Voir le projet suivant</span>
          <span className="sm:hidden">Suivant</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* En-tête éditorial + Photo Hero cliquable + Métriques clés */}
      <Reveal>
        <header className="svc-plaque overflow-hidden p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#e2c08a]/45 bg-[#d57a2a]/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#e2c08a]">
                  {getCategoryLabel(project.category)}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#bcb6ad]">
                  {project.year}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                  {project.subtitle}
                </span>
              </div>

              <h1 className="section-h2 text-white">{project.title}</h1>

              <p className="text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                {project.summary}
              </p>

              {/* Métriques clés */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="glass rounded-2xl px-4 py-3"
                    >
                      <p className="micro-label text-[0.62rem]">
                        {metric.label}
                      </p>
                      <p className="mt-1 font-display text-base font-medium text-[#e2c08a]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Badges AC rapides en haut */}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#928b81]">Fiches AC :</span>
                {project.acCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectAc(code)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-3 py-1 text-xs font-medium text-[#e2c08a] transition-colors hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]"
                  >
                    <span>{code}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* Hero image cliquable en Lightbox (ou fiche architecturale si aucune photo fournie) */}
            <div className="lg:col-span-5">
              {project.coverImage ? (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(heroGallery, 0)}
                  aria-label={`Agrandir l’image principale de ${project.title}`}
                  className="group relative block w-full overflow-hidden rounded-3xl border border-white/15 bg-black/50 text-left shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070504]/85 via-transparent to-transparent"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#070504]">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Agrandir ({heroGallery.length})</span>
                  </span>
                  <div className="absolute inset-x-4 bottom-3">
                    <p className="text-xs font-medium text-white/90">
                      {heroGallery[0]?.caption ?? project.tag}
                    </p>
                  </div>
                </button>
              ) : (
                <div className="glass plaque-ring flex aspect-[4/3] w-full flex-col justify-between rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-500/12 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                      {project.indexLabel} · {getCategoryLabel(project.category)}
                    </span>
                    <Sparkles
                      className="h-4 w-4 text-[#e2c08a]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-medium text-white">
                      Fiche technique &amp; schéma d’architecture
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#bcb6ad]">
                      Aucune photographie terrain n’a encore été ajoutée pour ce
                      projet personnel. Le détail technique et le schéma
                      interactif ci-dessous restent complets.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#bcb6ad]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
      </Reveal>

      {/* 01 · CONTEXTE & ENJEUX + 02 · RÉALISATION & ARCHITECTURE */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal delay={40} className="lg:col-span-5">
          <section
            aria-labelledby="detail-context-title"
            className="svc-plaque h-full p-6 sm:p-8"
          >
            <p className="micro-label text-[#e2c08a]">01 · CONTEXTE &amp; ENJEUX</p>
            <h2
              id="detail-context-title"
              className="mt-2 font-display text-2xl font-medium text-white"
            >
              Cadre technique et objectifs
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
              {project.context}
            </p>
            <div className="mt-5 rounded-2xl border border-white/10 bg-black/35 p-4">
              <p className="micro-label text-[0.62rem] text-[#e2c08a]">
                Synthèse opérationnelle
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                {project.summary}
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-7">
          <section
            aria-labelledby="detail-realization-title"
            className="svc-plaque flex h-full flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <p className="micro-label text-[#e2c08a]">
                02 · RÉALISATION &amp; ARCHITECTURE
              </p>
              <h2
                id="detail-realization-title"
                className="mt-2 font-display text-2xl font-medium text-white"
              >
                Démarche d’ingénierie mise en œuvre
              </h2>

              <ul className="mt-5 space-y-3.5">
                {project.realization.map((step, idx) => (
                  <li
                    key={step}
                    className="glass flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 font-display text-xs font-semibold text-[#e2c08a]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-white/90">
                      {step}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Outils &amp; Technologies mobilisés</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/18 bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-white"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      </div>

      {/* 03 · PREUVES & MESURES */}
      <Reveal delay={100}>
        <section
          aria-labelledby="detail-proofs-title"
          className="svc-plaque p-6 sm:p-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="micro-label text-[#e2c08a]">
                03 · PREUVES &amp; MESURES
              </p>
              <h2
                id="detail-proofs-title"
                className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
              >
                Éléments factuels, schémas &amp; galerie terrain
              </h2>
            </div>
            {project.gallery.length > 0 && (
              <span className="text-xs text-[#bcb6ad]">
                Cliquer sur une photographie pour ouvrir la visionneuse haute
                définition
              </span>
            )}
          </div>

          {/* Points de preuve */}
          <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {project.proofsHighlights.map((proof) => (
              <div
                key={proof}
                className="glass flex items-start gap-2.5 rounded-2xl p-4"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#d57a2a]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                  {proof}
                </p>
              </div>
            ))}
          </div>

          {/* Galerie cliquable Lightbox */}
          {project.gallery.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => onOpenLightbox(project.gallery, idx)}
                  aria-label={`Ouvrir en plein écran : ${img.caption}`}
                  className="glass group flex flex-col overflow-hidden rounded-2xl text-left transition-all hover:border-[#e2c08a]/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white opacity-85 backdrop-blur-md transition-all group-hover:bg-white group-hover:text-[#070504] group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs leading-snug text-[#bcb6ad] group-hover:text-white">
                      {img.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Schéma interactif conditionnel (AC23.03 ou Synergie Solaire) */}
          {project.hasSchematic === 'ac2303' && (
            <div className="mt-8">
              <DiagnosticCMTSchematic />
            </div>
          )}

          {project.hasSchematic === 'solar-synergy' && (
            <div className="mt-8">
              <SolarSynergySchematic
                mode={project.category === 'perso' ? 'perso' : 'sae401'}
                onNavigateProject={onSelectProject}
                onNavigateAc={onSelectAc}
              />
            </div>
          )}

          {project.hasSchematic === 'sae401-shelly' && (
            <div className="mt-8">
              <Sae401ShellySchematic onNavigateAc={onSelectAc} />
            </div>
          )}

          {/* Cartes de synergie cliquables si présentes */}
          {synergyProjects.length > 0 && (
            <div className="mt-8 glass plaque-ring rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                    <Leaf className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="micro-label text-[0.64rem] text-emerald-300">
                      COUPLAGE ÉNERGIE &amp; IOT
                    </p>
                    <h3 className="font-display text-lg font-medium text-white">
                      Projets en synergie directe
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onGoPersoProjects}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-[#070504]"
                >
                  <span>Voir la rubrique Projets Perso</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {synergyProjects.map((syn) => (
                  <button
                    key={syn.id}
                    type="button"
                    onClick={() => onSelectProject(syn.id)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/40 p-4 text-left transition-colors hover:border-emerald-400/60"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-emerald-300">
                        {syn.indexLabel} · {syn.tag}
                      </span>
                      <p className="mt-1 truncate font-display text-base font-medium text-white group-hover:text-emerald-300">
                        {syn.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#bcb6ad]">
                        {syn.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#bcb6ad] group-hover:text-emerald-300"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </Reveal>

      {/* 04 · COMPÉTENCES MOBILISÉES (FICHES AC) */}
      <Reveal delay={120}>
        <section
          aria-labelledby="detail-acs-title"
          className="svc-plaque p-6 sm:p-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="micro-label text-[#e2c08a]">
                04 · COMPÉTENCES MOBILISÉES (FICHES AC)
              </p>
              <h2
                id="detail-acs-title"
                className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl"
              >
                Apprentissages Critiques BUT GEII validés par ce projet
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#bcb6ad]">
              <Sparkles className="h-3.5 w-3.5 text-[#e2c08a]" aria-hidden="true" />
              <span>Accès en 1 clic à la Fiche AC complète</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {linkedAcs.map((ac) => (
              <button
                key={ac.code}
                type="button"
                onClick={() => onSelectAc(ac.code)}
                className="glass plaque-ring group flex flex-col justify-between gap-4 rounded-3xl p-5 text-left transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[#e2c08a]/45 bg-[#d57a2a]/20 px-3 py-0.5 font-display text-xs font-semibold text-[#e2c08a]">
                        {ac.code}
                      </span>
                      <span className="text-xs text-[#bcb6ad]">
                        {ac.levelLabel} · {ac.butLevel}
                      </span>
                    </div>
                    <span className="font-display text-sm font-semibold text-[#e2c08a]">
                      {ac.evaluationDisplay}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-medium text-white group-hover:text-[#e2c08a] sm:text-lg">
                    {ac.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#bcb6ad]">
                    {ac.justification}
                  </p>
                </div>

                <div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${ac.evaluation}%`,
                        background:
                          'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
                      }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-medium text-white/90">
                    <span>Ouvrir la fiche AC (4 blocs IUT)</span>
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

      {/* Barre inférieure de navigation Projet Précédent / Suivant */}
      <nav
        aria-label="Navigation entre études de cas"
        className="glass flex flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <button
          type="button"
          onClick={() => onSelectProject(prevProject.id)}
          className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#e2c08a]/50 hover:bg-white/[0.06]"
        >
          <ArrowLeft
            className="h-4 w-4 shrink-0 text-[#e2c08a] transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="micro-label text-[0.6rem] text-[#928b81]">
              Projet précédent ({prevProject.indexLabel})
            </p>
            <p className="truncate font-display text-sm font-medium text-white">
              {prevProject.title}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#bcb6ad] transition-colors hover:text-white"
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Liste des projets</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectProject(nextProject.id)}
          className="group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-right transition-colors hover:border-[#e2c08a]/50 hover:bg-white/[0.06]"
        >
          <div className="min-w-0">
            <p className="micro-label text-[0.6rem] text-[#928b81]">
              Projet suivant ({nextProject.indexLabel})
            </p>
            <p className="truncate font-display text-sm font-medium text-white">
              {nextProject.title}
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
