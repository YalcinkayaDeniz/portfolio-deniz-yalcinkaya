import React, { useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { CONTACT_LINKS, PROFILE_DATA } from '../../data/profile';
import {
  HERO_MATERIALS,
  Hero3DScene,
  type HeroMaterialInfo,
} from './Hero3DScene';

export interface HeroSectionProps {
  onExploreCompetences: () => void;
  onExploreProjects: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCompetences,
  onExploreProjects,
}) => {
  const [materialIndex, setMaterialIndex] = useState<number>(0);

  const handleMaterialChange = useCallback(
    (_material: HeroMaterialInfo, index: number) => {
      setMaterialIndex(index);
    },
    []
  );

  const handleCycleMaterialClick = useCallback(() => {
    setMaterialIndex((prev) => (prev + 1) % HERO_MATERIALS.length);
  }, []);

  const activeMaterial = HERO_MATERIALS[materialIndex] ?? HERO_MATERIALS[0];

  return (
    <section
      aria-label="Présentation principale"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-between px-4 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-12"
    >
      {/* Top architectural header */}
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="micro-label text-[#e2c08a]">
            BUT 3 GEII · PARCOURS AII · ALTERNANT NAVAL GROUP TOULON
          </p>
          <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[0.7rem] font-medium tracking-[0.14em] text-[#bcb6ad] uppercase sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d57a2a]" />
            {PROFILE_DATA.fullName} · Base navale de Toulon
          </span>
        </div>

        <h1 className="hero-h1 max-w-[16ch] text-white">
          Automatisme, Électronique &amp; Systèmes Critiques.
        </h1>
      </header>

      {/* Interactive 3D Centerpiece */}
      <div className="my-3 flex flex-col items-center justify-center sm:my-2">
        <div className="relative h-[230px] w-full max-w-[440px] sm:h-[280px] sm:max-w-[500px] lg:h-[310px] lg:max-w-[540px]">
          <Hero3DScene
            materialIndex={materialIndex}
            onMaterialChange={handleMaterialChange}
            className="h-full w-full"
          />
        </div>

        {/* Instruction micro-pill + Active clickable material badge */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
          <span className="micro-label rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-1.5 text-[0.66rem] tracking-[0.16em] text-[#bcb6ad]">
            MODULE PCB 3D « DY · GEII » · GLISSER POUR TOURNER · CLIQUER POUR CHANGER DE MATÉRIAU
          </span>

          <button
            type="button"
            onClick={handleCycleMaterialClick}
            title={`Changer de matériau (${activeMaterial.spec})`}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:border-[#e2c08a]/60 hover:bg-white/[0.08]"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border border-white/40"
              style={{ backgroundColor: activeMaterial.swatch }}
            />
            <span className="font-display tracking-tight text-[#e2c08a]">
              {activeMaterial.indexLabel}
            </span>
            <span className="text-white/40">·</span>
            <span>{activeMaterial.name}</span>
          </button>
        </div>
      </div>

      {/* Bottom 2-column architectural footer */}
      <div className="grid grid-cols-1 items-end gap-6 border-t border-white/12 pt-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <p className="max-w-2xl text-sm leading-relaxed text-[#bcb6ad] sm:text-base">
            Alternant au{' '}
            <strong className="font-medium text-white">
              Département 2EA de Naval Group Toulon
            </strong>{' '}
            (MCO bâtiments de surface &amp; sous-marins — FDI, FLF Aconit, CMT
            Andromède, SNA Rubis), je conçois et maintiens des systèmes mêlant{' '}
            <span className="text-white">
              conception électronique, automatisme industriel et supervision IoT
            </span>
            .
          </p>

          <div>
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#e2c08a] transition-colors hover:text-white"
            >
              <span>Parcourir les 10 réalisations &amp; preuves terrain</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
          <button
            type="button"
            onClick={onExploreCompetences}
            className="btn-pill btn-pill-solid text-sm"
          >
            <span>Explorer mes compétences</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={CONTACT_LINKS.cvUrl}
            download={CONTACT_LINKS.cvDownloadName}
            className="btn-pill text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Télécharger le CV (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
