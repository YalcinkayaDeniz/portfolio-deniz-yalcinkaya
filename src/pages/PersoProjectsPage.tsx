import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Expand,
  Leaf,
  Sun,
  Wrench,
} from 'lucide-react';
import { SolarSynergySchematic } from '../components/schematics/SolarSynergySchematic';
import { Reveal } from '../components/ui/Reveal';
import { getProjectById } from '../data/relations';
import type { Project, ProjectImage } from '../types/portfolio';

export interface PersoProjectsPageProps {
  onSelectProject: (projectId: string) => void;
  onSelectAc: (acCode: string) => void;
  onOpenLightbox: (images: ProjectImage[], initialIndex?: number) => void;
}

const PERSO_TERRAIN_GALLERY: ProjectImage[] = [
  {
    src: './images/perso/pv-installation-3kw.jpg',
    alt: 'Installation photovoltaïque personnelle de 3 kW (6 panneaux au sol)',
    caption:
      'Installation solaire 3 kW — 6 panneaux photovoltaïques en autoconsommation',
  },
  {
    src: './images/perso/coffret-protection-solaire.jpg',
    alt: 'Boîtier de protection solaire IP65 et pince ampèremétrique sur la phase d’arrivée',
    caption:
      'Boîtier de protection solaire (différentiel, C20, parafoudre) & Pince 1 sur sa phase d’arrivée',
  },
  {
    src: './images/perso/shelly-em-disjoncteur.jpg',
    alt: 'Module Shelly EM et pince ampèremétrique sur la phase d’arrivée du gros disjoncteur',
    caption:
      'Shelly EM & Pince 2 clipsée sur la phase d’arrivée du gros disjoncteur principal',
  },
  {
    src: './images/perso/esp32-afficheur-solaire.jpg',
    alt: 'Boîtier imprimé en 3D d’affichage numérique solaire ESP32',
    caption:
      'Afficheur ESP32 (boîtier 3D) : puissance RÉSEAU / SOLAIRE / CONSO J sur écran I2C + LEDs',
  },
];

export const PersoProjectsPage: React.FC<PersoProjectsPageProps> = ({
  onSelectProject,
  onSelectAc,
  onOpenLightbox,
}) => {
  const esp32Project = useMemo(() => getProjectById('perso-afficheur-esp32'), []);
  const pvProject = useMemo(() => getProjectById('perso-photovoltaique-3kw'), []);
  const sae401Project = useMemo(() => getProjectById('sae-shelly-em'), []);

  const persoCards: { project: Project; icon: React.ReactNode; accent: string }[] =
    useMemo(() => {
      const list: { project: Project; icon: React.ReactNode; accent: string }[] =
        [];
      if (esp32Project) {
        list.push({
          project: esp32Project,
          icon: <Cpu className="h-5 w-5" aria-hidden="true" />,
          accent: 'emerald',
        });
      }
      if (pvProject) {
        list.push({
          project: pvProject,
          icon: <Sun className="h-5 w-5" aria-hidden="true" />,
          accent: 'amber',
        });
      }
      return list;
    }, [esp32Project, pvProject]);

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 pt-28 pb-12 sm:px-8 sm:pt-32 lg:px-12">
      {/* En-tête Rubrique 4 */}
      <Reveal>
        <section
          aria-labelledby="perso-page-title"
          className="svc-plaque p-6 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="micro-label text-emerald-300">
                RUBRIQUE 04 · RÉALISATIONS PERSONNELLES
              </p>
              <h1 id="perso-page-title" className="section-h2 mt-2 text-white">
                Projets Perso : IoT ESP32 &amp; Solaire 3 kW
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
                Au-delà des projets universitaires et de l’alternance chez Naval
                Group, ces deux réalisations personnelles mettent concrètement en
                œuvre mes compétences en électronique embarquée, impression 3D,
                câblage électrique et suivi énergétique domestique.
              </p>
            </div>

            {sae401Project && (
              <button
                type="button"
                onClick={() => onSelectProject(sae401Project.id)}
                className="btn-pill shrink-0 border-white/20 bg-white/[0.04] text-xs text-[#bcb6ad] hover:border-white/40 hover:text-white sm:text-sm"
              >
                <span>Voir aussi la SAÉ 4.01 (LabView)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* 2 Larges Cartes .glass */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {persoCards.map(({ project, icon, accent }) => (
              <article
                key={project.id}
                className="glass plaque-ring flex flex-col justify-between gap-6 rounded-[34px] p-6 sm:p-8"
              >
                <div>
                  {/* Header carte */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                          accent === 'emerald'
                            ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                            : 'border-[#e2c08a]/45 bg-[#d57a2a]/15 text-[#e2c08a]'
                        }`}
                      >
                        {icon}
                      </span>
                      <div>
                        <span className="micro-label text-[0.64rem] text-[#e2c08a]">
                          {project.indexLabel} · {project.subtitle}
                        </span>
                        <h2 className="mt-0.5 font-display text-xl font-medium text-white sm:text-2xl">
                          {project.title}
                        </h2>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#bcb6ad]">
                      {project.year}
                    </span>
                  </div>

                  {/* Résumé */}
                  <p className="mt-4 text-sm leading-relaxed text-[#bcb6ad]">
                    {project.summary}
                  </p>

                  {/* Photographie principale cliquable en Lightbox */}
                  {project.coverImage && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox(
                          project.gallery.length > 0
                            ? project.gallery
                            : [
                                {
                                  src: project.coverImage,
                                  alt: project.title,
                                  caption: project.title,
                                },
                              ],
                          0
                        )
                      }
                      aria-label={`Agrandir la photo de ${project.title}`}
                      className="group relative mt-5 block w-full overflow-hidden rounded-2xl border border-white/15 bg-black/50 text-left"
                    >
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070504]/80 via-transparent to-transparent"
                      />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#070504]">
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="absolute bottom-2.5 left-3.5 right-3.5 truncate text-xs font-medium text-white/90">
                        {project.gallery[0]?.caption ?? project.tag}
                      </span>
                    </button>
                  )}

                  {/* Métriques techniques */}
                  {project.metrics && (
                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-white/10 bg-black/40 px-3.5 py-2.5"
                        >
                          <p className="micro-label text-[0.6rem]">
                            {m.label}
                          </p>
                          <p className="mt-0.5 font-display text-sm font-medium text-white">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Points techniques */}
                  <ul className="mt-5 space-y-2">
                    {project.realization.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Outils */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-[#bcb6ad]"
                      >
                        <Wrench
                          className="h-3 w-3 text-[#d57a2a]"
                          aria-hidden="true"
                        />
                        <span>{tool}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pied de carte : Badges AC cliquables + Voir l'étude de cas */}
                <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.acCodes.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onSelectAc(code)}
                        className="rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2.5 py-1 text-xs font-medium text-[#e2c08a] transition-colors hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]"
                      >
                        {code}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="btn-pill btn-pill-solid shrink-0 text-xs sm:text-sm"
                  >
                    <span>Voir l’étude de cas</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ============================================================
          ENCART SIGNATURE : COUPLAGE DES 2 PROJETS PERSONNELS
      ============================================================ */}
      <Reveal delay={80}>
        <section
          aria-labelledby="synergy-signature-title"
          className="svc-plaque plaque-ring p-6 sm:p-10 lg:p-12"
        >
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 to-[#d57a2a]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                <Leaf className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>COUPLAGE PROJETS PERSO · ÉNERGIE 3 KW &amp; IOT ESP32</span>
              </span>
              <h2
                id="synergy-signature-title"
                className="section-h2 mt-3 text-white"
              >
                Écosystème domestique : Panneaux 3 kW → Micro-onduleur 6 voies
                → Shelly EM → Afficheur ESP32
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#bcb6ad]">
                Les 6 panneaux de 3 kW fournissent le courant continu (DC) à un
                micro-onduleur à 6 voies dont la sortie AC rejoint le boîtier de
                protection solaire. Le Shelly EM reçoit les mesures des 2 pinces
                ampèremétriques et les renvoie par requêtes HTTP sur le réseau
                local de la maison ; l’afficheur ESP32, branché sur le secteur
                dans le salon, se connecte en Wi-Fi pour les afficher en temps
                réel.
              </p>
            </div>
          </div>

          {/* Schéma SVG interactif SolarSynergySchematic (mode perso uniquement) */}
          <SolarSynergySchematic
            mode="perso"
            onNavigateProject={onSelectProject}
            onNavigateAc={onSelectAc}
          />

          {/* Galerie terrain réelle — Projets Perso (4 photos) */}
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="micro-label text-[0.64rem] text-emerald-300">
                  PREUVES TERRAIN · PROJETS PERSONNELS
                </p>
                <h3 className="mt-1 font-display text-lg font-medium text-white sm:text-xl">
                  Photos réelles de l’installation 3 kW, des protections, du
                  Shelly EM &amp; du boîtier ESP32
                </h3>
              </div>
              <span className="text-xs text-[#bcb6ad]">
                Cliquer pour inspecter dans la visionneuse
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PERSO_TERRAIN_GALLERY.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenLightbox(PERSO_TERRAIN_GALLERY, idx)}
                  aria-label={`Ouvrir en plein écran : ${img.caption}`}
                  className="glass group flex flex-col overflow-hidden rounded-3xl text-left transition-all hover:border-[#e2c08a]/65"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/60">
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
        </section>
      </Reveal>
    </div>
  );
};
