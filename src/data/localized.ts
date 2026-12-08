import type { Language } from '../contexts/LanguageContext';
import type {
  AcFiche,
  But3CompetenceBlock,
  CompetenceBlock,
  ProfileData,
  Project,
  ProjectImage,
  QuickAccessCard,
  TimelineItem,
  ToolTag,
} from '../types/portfolio';
import { AC_FICHES, BUT3_BLOCKS, COMPETENCE_BLOCKS } from './competences';
import {
  AC_FICHES_EN,
  BUT3_BLOCKS_EN,
  COMPETENCE_BLOCKS_EN,
  PERSO_TERRAIN_GALLERY_EN,
  PERSO_TERRAIN_GALLERY_FR,
  PROFILE_DATA_EN,
  PROJECTS_EN,
  QUICK_ACCESS_CARDS_EN,
  TIMELINE_ITEMS_EN,
  TOOL_TAGS_EN,
} from './contentEn';
import {
  PROFILE_DATA,
  QUICK_ACCESS_CARDS,
  TIMELINE_ITEMS,
  TOOL_TAGS,
} from './profile';
import { PROJECTS } from './projects';

export function getLocalizedProfile(lang: Language): ProfileData {
  return lang === 'en' ? PROFILE_DATA_EN : PROFILE_DATA;
}

export function getLocalizedTimeline(lang: Language): TimelineItem[] {
  return lang === 'en' ? TIMELINE_ITEMS_EN : TIMELINE_ITEMS;
}

export function getLocalizedQuickAccess(lang: Language): QuickAccessCard[] {
  return lang === 'en' ? QUICK_ACCESS_CARDS_EN : QUICK_ACCESS_CARDS;
}

export function getLocalizedToolTags(lang: Language): ToolTag[] {
  if (lang === 'fr') return TOOL_TAGS;
  return TOOL_TAGS.map((tool) => {
    const tr = TOOL_TAGS_EN[tool.id];
    return tr ? { ...tool, ...tr } : tool;
  });
}

export function localizeProject(project: Project, lang: Language): Project {
  if (lang === 'fr') return project;
  const tr = PROJECTS_EN[project.id];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title,
    subtitle: tr.subtitle,
    tag: tr.tag,
    summary: tr.summary,
    context: tr.context,
    realization: tr.realization,
    proofsHighlights: tr.proofsHighlights,
    metrics: tr.metrics,
    tools: tr.tools,
    gallery: project.gallery.map((img, idx) => {
      const cap = tr.galleryCaptions[idx];
      return cap ? { ...img, alt: cap.alt, caption: cap.caption } : img;
    }),
  };
}

export function getLocalizedProjects(lang: Language): Project[] {
  return PROJECTS.map((p) => localizeProject(p, lang));
}

export function getLocalizedProjectById(
  id: string,
  lang: Language
): Project | undefined {
  const found = PROJECTS.find((p) => p.id === id);
  return found ? localizeProject(found, lang) : undefined;
}

export function localizeCompetenceBlock(
  block: CompetenceBlock,
  lang: Language
): CompetenceBlock {
  if (lang === 'fr') return block;
  const tr = COMPETENCE_BLOCKS_EN[block.id];
  return tr ? { ...block, ...tr } : block;
}

export function getLocalizedCompetenceBlocks(
  lang: Language
): CompetenceBlock[] {
  return COMPETENCE_BLOCKS.map((b) => localizeCompetenceBlock(b, lang));
}

export function getLocalizedBut3Blocks(
  lang: Language
): But3CompetenceBlock[] {
  if (lang === 'fr') return BUT3_BLOCKS;
  return BUT3_BLOCKS.map((b) => {
    const tr = BUT3_BLOCKS_EN[b.id];
    return tr ? { ...b, ...tr } : b;
  });
}

export function localizeAcFiche(ac: AcFiche, lang: Language): AcFiche {
  if (lang === 'fr') return ac;
  const tr = AC_FICHES_EN[ac.code];
  return tr ? { ...ac, ...tr } : ac;
}

export function getLocalizedAcFiches(lang: Language): AcFiche[] {
  return AC_FICHES.map((ac) => localizeAcFiche(ac, lang));
}

export function getLocalizedAcByCode(
  code: string,
  lang: Language
): AcFiche | undefined {
  const found = AC_FICHES.find((ac) => ac.code === code);
  return found ? localizeAcFiche(found, lang) : undefined;
}

export function getLocalizedProjectsForAc(
  acCode: string,
  lang: Language
): Project[] {
  const ac = AC_FICHES.find((item) => item.code === acCode);
  const rawProjects = !ac
    ? PROJECTS.filter((p) => p.acCodes.includes(acCode))
    : (() => {
        const list = ac.projectIds
          .map((id) => PROJECTS.find((p) => p.id === id))
          .filter((p): p is Project => Boolean(p));
        const seen = new Set(list.map((p) => p.id));
        for (const p of PROJECTS) {
          if (p.acCodes.includes(acCode) && !seen.has(p.id)) {
            list.push(p);
            seen.add(p.id);
          }
        }
        return list;
      })();

  return rawProjects.map((p) => localizeProject(p, lang));
}

function getLocalizedAllCompetenceBlocks(lang: Language): CompetenceBlock[] {
  const validated = COMPETENCE_BLOCKS.map((b) => localizeCompetenceBlock(b, lang));
  const but3 = getLocalizedBut3Blocks(lang).map((b) => ({
    id: b.id,
    competence: b.competence,
    levelNumber: b.levelNumber,
    butLevel: 'BUT3' as const,
    title: b.title,
    subtitle: b.subtitle,
    evalRange: lang === 'en' ? 'BUT 3 · In progress' : 'BUT 3 · En cours',
    acCodes: b.acTargets.map((target) => target.code),
  }));
  return [...validated, ...but3];
}

export function getLocalizedCompetenceBlocksForAcCodes(
  acCodes: string[],
  lang: Language
): CompetenceBlock[] {
  const matchedBlockIds = new Set<string>();
  for (const code of acCodes) {
    const ac = AC_FICHES.find((a) => a.code === code);
    if (ac) {
      matchedBlockIds.add(ac.blockId);
    }
  }
  return getLocalizedAllCompetenceBlocks(lang).filter((b) =>
    matchedBlockIds.has(b.id)
  );
}

export function getLocalizedCompetenceBlocksForProject(
  projectId: string,
  lang: Language
): CompetenceBlock[] {
  const project = PROJECTS.find((p) => p.id === projectId);
  const acs = !project
    ? AC_FICHES.filter((ac) => ac.projectIds.includes(projectId))
    : (() => {
        const list = project.acCodes
          .map((code) => AC_FICHES.find((ac) => ac.code === code))
          .filter((ac): ac is AcFiche => Boolean(ac));
        const seen = new Set(list.map((ac) => ac.code));
        for (const ac of AC_FICHES) {
          if (ac.projectIds.includes(projectId) && !seen.has(ac.code)) {
            list.push(ac);
            seen.add(ac.code);
          }
        }
        return list;
      })();

  const matchedIds = new Set(acs.map((ac) => ac.blockId));
  return getLocalizedAllCompetenceBlocks(lang).filter((b) =>
    matchedIds.has(b.id)
  );
}

export function getLocalizedProjectsForCompetenceBlock(
  blockId: string,
  lang: Language
): Project[] {
  const block = getLocalizedAllCompetenceBlocks(lang).find(
    (b) => b.id === blockId
  );
  if (!block) return [];
  const seen = new Set<string>();
  const result: Project[] = [];
  for (const code of block.acCodes) {
    for (const p of getLocalizedProjectsForAc(code, lang)) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        result.push(p);
      }
    }
  }
  return result;
}

export function getLocalizedProjectsForTool(
  toolIdOrLabel: string,
  lang: Language
): Project[] {
  const tool = TOOL_TAGS.find(
    (t) => t.id === toolIdOrLabel || t.label === toolIdOrLabel
  );
  if (!tool) {
    return PROJECTS.filter((p) => p.tools.includes(toolIdOrLabel)).map((p) =>
      localizeProject(p, lang)
    );
  }
  return tool.projectIds
    .map((id) => getLocalizedProjectById(id, lang))
    .filter((p): p is Project => Boolean(p));
}

export function getLocalizedSynergyProjects(
  projectId: string,
  lang: Language
): Project[] {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project?.synergyProjectIds?.length) return [];
  return project.synergyProjectIds
    .map((id) => getLocalizedProjectById(id, lang))
    .filter((p): p is Project => Boolean(p));
}

export function getLocalizedPersoTerrainGallery(lang: Language): ProjectImage[] {
  return lang === 'en' ? PERSO_TERRAIN_GALLERY_EN : PERSO_TERRAIN_GALLERY_FR;
}
