import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Award, ChevronDown, Leaf, Wrench } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  UI_TEXT,
  getCategoryLabel,
  getCompetenceDisplayName,
} from '../../data/i18n';
import { getLocalizedCompetenceBlocksForProject } from '../../data/localized';
import type {
  CompetenceBlock,
  Project,
  ProjectCategory,
} from '../../types/portfolio';

export interface ExpandableProjectCardProps {
  project: Project;
  onSelectProject: (projectId: string) => void;
  onSelectCompetence: (block: CompetenceBlock) => void;
  onOpenSynergy?: () => void;
  className?: string;
}

function getCategoryBadgeClass(category: ProjectCategory): string {
  switch (category) {
    case 'naval':
      return 'border-[#e2c08a]/45 bg-[#d57a2a]/20 text-[#e2c08a]';
    case 'perso':
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300';
    case 'sae':
    default:
      return 'border-white/20 bg-white/[0.08] text-white/90';
  }
}

export const ExpandableProjectCard: React.FC<ExpandableProjectCardProps> = ({
  project,
  onSelectProject,
  onSelectCompetence,
  onOpenSynergy,
  className = '',
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].projectCard;
  const [isOpen, setIsOpen] = useState(false);

  const linkedCompetences = useMemo(
    () => getLocalizedCompetenceBlocksForProject(project.id, lang),
    [project.id, lang]
  );

  const handleToggleCard = () => {
    setIsOpen((prev) => !prev);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggleCard();
    }
  };

  const hasSynergy =
    project.category === 'perso' && Boolean(project.synergyProjectIds?.length);
  const categoryLabel = getCategoryLabel(project.category, lang, 'medium');

  return (
    <article
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={`${project.title} — ${categoryLabel}`}
      onClick={handleToggleCard}
      onKeyDown={handleKeyDown}
      className={`crow sl group select-none ${isOpen ? 'is-open' : ''} ${className}`}
    >
      {/* Background cover image (.sl-bg) */}
      {project.coverImage ? (
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className={`sl-bg ${
            project.gallery[0]?.fit === 'contain'
              ? '!object-contain bg-white/95 p-6'
              : ''
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="sl-bg bg-gradient-to-br from-emerald-950/60 via-[#0d0806] to-[#261409]"
        />
      )}

      {/* Obsidian readability gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 5, 4, 0.84) 0%, rgba(7, 5, 4, 0.34) 44%, rgba(7, 5, 4, 0.94) 100%)',
        }}
      />

      {/* Top expanded header: index, category, tools & summary */}
      <div
        className={`relative z-[2] flex flex-col justify-between gap-3 px-5 pt-4 transition-all duration-500 sm:px-7 sm:pt-6 ${
          isOpen
            ? 'opacity-100 translate-y-0'
            : 'pointer-events-none -translate-y-2 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          {/* Top-left: index + category + year */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 font-display text-xs font-medium tracking-[0.16em] text-[#e2c08a] backdrop-blur-md">
              {project.indexLabel}
            </span>
            <span
              className={`rounded-full border px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] backdrop-blur-md ${getCategoryBadgeClass(
                project.category
              )}`}
            >
              {categoryLabel}
            </span>
            <span className="hidden rounded-full border border-white/12 bg-black/45 px-2.5 py-0.5 text-[11px] text-[#bcb6ad] sm:inline-flex">
              {project.year}
            </span>
          </div>

          {/* Top-right: tools tags */}
          <div className="hidden flex-wrap items-center justify-end gap-1.5 sm:flex">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[11px] text-[#bcb6ad] backdrop-blur-md"
              >
                <Wrench className="h-2.5 w-2.5 text-[#d57a2a]" aria-hidden="true" />
                <span>{tool}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Short technical summary */}
        <p className="line-clamp-3 max-w-3xl text-xs leading-relaxed text-white/90 drop-shadow-sm sm:line-clamp-4 sm:text-sm">
          {project.summary}
        </p>
      </div>

      {/* Bottom inset frosted glass bar (.sl-glass) */}
      <div className="sl-glass z-[3] flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        {/* Left: Title (.card-h3) + Tag / Subtitle */}
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2 sm:hidden">
            <span className="font-display text-[11px] font-medium tracking-[0.14em] text-[#e2c08a]">
              {project.indexLabel} · {categoryLabel}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#bcb6ad] transition-transform duration-300 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
          <h3 className="card-h3 truncate text-white">{project.title}</h3>
          <p className="mt-0.5 truncate text-xs text-[#bcb6ad] sm:text-sm">
            {project.tag}
          </p>
        </div>

        {/* Right: Clickable Competence badges + optional Synergy badge + Étude de cas button */}
        <div className="flex flex-wrap items-center gap-1.5 sm:justify-end sm:gap-2">
          {linkedCompetences.map((block) => (
            <button
              key={block.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectCompetence(block);
              }}
              title={`${block.title} — ${t.viewSkillTooltip}`}
              className="inline-flex items-center gap-1 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#e2c08a] transition-colors hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]"
            >
              <Award className="h-3 w-3" aria-hidden="true" />
              <span>
                {getCompetenceDisplayName(block.competence, lang)} ·{' '}
                {t.levelShort} {block.levelNumber}
              </span>
            </button>
          ))}

          {hasSynergy && onOpenSynergy && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenSynergy();
              }}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition-colors hover:border-emerald-300 hover:bg-emerald-400 hover:text-[#070504]"
            >
              <Leaf className="h-3 w-3" aria-hidden="true" />
              <span>{t.synergyBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(project.id);
            }}
            className="btn-pill btn-pill-solid ml-auto px-3.5 py-1.5 text-xs sm:ml-1 sm:px-4 sm:py-2"
          >
            <span>{t.caseStudy}</span>
            <ArrowUpRight className="sl-arrow h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
