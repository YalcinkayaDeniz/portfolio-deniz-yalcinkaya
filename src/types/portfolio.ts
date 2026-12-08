export type NavRoute = 'accueil' | 'projets' | 'competences' | 'contact';

export type CompetenceSectionTab = 'all' | 'blocks' | 'tools';

export type ProjectCategory = 'sae' | 'naval' | 'perso';

export type CompetenceName = 'Concevoir' | 'Vérifier' | 'Maintenir' | 'Intégrer';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface Project {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tag: string;
  year: string;
  summary: string;
  context: string;
  realization: string[];
  proofsHighlights: string[];
  metrics?: { label: string; value: string }[];
  coverImage: string;
  gallery: ProjectImage[];
  acCodes: string[];
  tools: string[];
  synergyProjectIds?: string[];
  hasSchematic?: 'ac2303' | 'solar-synergy' | 'sae401-shelly';
}

export interface AcTrace {
  id: string;
  label: string;
  context: string;
  score: number | null;
  description: string;
  improvementAxis: string;
  images: ProjectImage[];
}

export interface AcFiche {
  code: string;
  title: string;
  competenceName: CompetenceName;
  levelLabel: string;
  butLevel: 'BUT1' | 'BUT2' | 'BUT3';
  status: 'validated' | 'in-progress';
  blockId: string;
  evaluation: number | null;
  evaluationDisplay: string;
  justification: string;
  improvementAxes: string[];
  projectIds: string[];
  traces: AcTrace[];
  hasInteractiveSchematic?: 'ac2303';
}

export interface CompetenceBlock {
  id: string;
  competence: CompetenceName;
  levelNumber: number;
  butLevel: 'BUT1' | 'BUT2' | 'BUT3';
  title: string;
  subtitle: string;
  evalRange: string;
  highlightRing?: boolean;
  acCodes: string[];
}

export interface But3CompetenceBlock {
  id: string;
  competence: CompetenceName;
  levelNumber: number;
  title: string;
  subtitle: string;
  acTargets: { code: string; title: string }[];
}

export interface ToolTag {
  id: string;
  label: string;
  category: string;
  description: string;
  projectIds: string[];
  acCodes: string[];
  but3BlockIds?: string[];
  usageNote?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  badge?: string;
}

export interface QuickAccessCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  route: NavRoute;
  categoryFilter?: ProjectCategory;
  metric: string;
}

export interface ContactLinks {
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  cvUrl: string;
  cvDownloadName: string;
}

export interface ProfileData {
  fullName: string;
  firstName: string;
  lastName: string;
  age: number;
  headline: string;
  formation: string;
  parcours: string;
  school: string;
  period: string;
  alternance: {
    company: string;
    site: string;
    department: string;
    service: string;
    scope: string;
  };
  supervision: {
    companyTutor: string;
    universityTutor: string;
  };
  objective: string;
  highlights: string[];
  certifications: string[];
  languages: string[];
  mobility: string;
  geiiLogoUrl: string;
}
