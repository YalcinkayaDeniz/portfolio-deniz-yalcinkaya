import { AC_FICHES, BUT3_BLOCKS, COMPETENCE_BLOCKS } from './competences';
import { TOOL_TAGS } from './profile';
import { PROJECTS } from './projects';
import type {
  AcFiche,
  But3CompetenceBlock,
  CompetenceBlock,
  Project,
  ToolTag,
} from '../types/portfolio';

function but3ToCompetenceBlock(block: But3CompetenceBlock): CompetenceBlock {
  return {
    id: block.id,
    competence: block.competence,
    levelNumber: block.levelNumber,
    butLevel: 'BUT3',
    title: block.title,
    subtitle: block.subtitle,
    evalRange: 'BUT 3 · En cours',
    acCodes: block.acTargets.map((target) => target.code),
  };
}

export function getAllCompetenceBlocks(): CompetenceBlock[] {
  return [
    ...COMPETENCE_BLOCKS,
    ...BUT3_BLOCKS.map(but3ToCompetenceBlock),
  ];
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function getAcByCode(code: string): AcFiche | undefined {
  return AC_FICHES.find((ac) => ac.code === code);
}

export function getProjectsForAc(acCode: string): Project[] {
  const ac = getAcByCode(acCode);
  if (!ac) {
    return PROJECTS.filter((project) => project.acCodes.includes(acCode));
  }
  const byExplicitIds = ac.projectIds
    .map((id) => getProjectById(id))
    .filter((p): p is Project => Boolean(p));

  const seen = new Set(byExplicitIds.map((p) => p.id));
  for (const project of PROJECTS) {
    if (project.acCodes.includes(acCode) && !seen.has(project.id)) {
      byExplicitIds.push(project);
      seen.add(project.id);
    }
  }
  return byExplicitIds;
}

export function getAcsForProject(projectId: string): AcFiche[] {
  const project = getProjectById(projectId);
  if (!project) {
    return AC_FICHES.filter((ac) => ac.projectIds.includes(projectId));
  }
  const byExplicitCodes = project.acCodes
    .map((code) => getAcByCode(code))
    .filter((ac): ac is AcFiche => Boolean(ac));

  const seen = new Set(byExplicitCodes.map((ac) => ac.code));
  for (const ac of AC_FICHES) {
    if (ac.projectIds.includes(projectId) && !seen.has(ac.code)) {
      byExplicitCodes.push(ac);
      seen.add(ac.code);
    }
  }
  return byExplicitCodes;
}

export function getSynergyProjects(projectId: string): Project[] {
  const project = getProjectById(projectId);
  if (!project?.synergyProjectIds?.length) {
    return [];
  }
  return project.synergyProjectIds
    .map((id) => getProjectById(id))
    .filter((p): p is Project => Boolean(p));
}

export function getProjectsForTool(toolIdOrLabel: string): Project[] {
  const tool: ToolTag | undefined = TOOL_TAGS.find(
    (t) => t.id === toolIdOrLabel || t.label === toolIdOrLabel
  );
  if (!tool) {
    return PROJECTS.filter((p) => p.tools.includes(toolIdOrLabel));
  }
  return tool.projectIds
    .map((id) => getProjectById(id))
    .filter((p): p is Project => Boolean(p));
}

export function getAcsForTool(toolIdOrLabel: string): AcFiche[] {
  const tool: ToolTag | undefined = TOOL_TAGS.find(
    (t) => t.id === toolIdOrLabel || t.label === toolIdOrLabel
  );
  if (!tool) {
    return [];
  }
  return tool.acCodes
    .map((code) => getAcByCode(code))
    .filter((ac): ac is AcFiche => Boolean(ac));
}

export function getCompetenceBlockById(
  blockId: string
): CompetenceBlock | undefined {
  return getAllCompetenceBlocks().find((block) => block.id === blockId);
}

export function getCompetenceBlocksForAcCodes(
  acCodes: string[]
): CompetenceBlock[] {
  const matchedBlockIds = new Set<string>();
  for (const code of acCodes) {
    const ac = getAcByCode(code);
    if (ac) {
      matchedBlockIds.add(ac.blockId);
    }
  }
  return getAllCompetenceBlocks().filter((block) =>
    matchedBlockIds.has(block.id)
  );
}

export function getCompetenceBlocksForProject(
  projectId: string
): CompetenceBlock[] {
  const acs = getAcsForProject(projectId);
  const matchedBlockIds = new Set(acs.map((ac) => ac.blockId));
  return getAllCompetenceBlocks().filter((block) =>
    matchedBlockIds.has(block.id)
  );
}

export function getProjectsForCompetenceBlock(blockId: string): Project[] {
  const block = getCompetenceBlockById(blockId);
  if (!block) {
    return [];
  }
  const seen = new Set<string>();
  const result: Project[] = [];
  for (const code of block.acCodes) {
    for (const project of getProjectsForAc(code)) {
      if (!seen.has(project.id)) {
        seen.add(project.id);
        result.push(project);
      }
    }
  }
  return result;
}
