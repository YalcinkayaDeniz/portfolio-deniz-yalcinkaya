import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CompetenceName,
  CompetenceSectionTab,
  NavRoute,
} from '../types/portfolio';

export type ProjectFilterCategory = 'all' | 'sae' | 'naval' | 'perso';
export type CompetenceFilterName = 'all' | CompetenceName;
export type CompetenceFilterLevel = 'all' | 'BUT1' | 'BUT2' | 'BUT3';

export interface PortfolioRouteState {
  route: NavRoute;
  projectId: string | null;
  acCode: string | null;
  projectCategory: ProjectFilterCategory;
  toolId: string | null;
  competenceFilter: CompetenceFilterName;
  levelFilter: CompetenceFilterLevel;
  blockId: string | null;
  section: CompetenceSectionTab;
}

export interface GoProjectsOptions {
  category?: ProjectFilterCategory;
  toolId?: string;
}

export interface GoCompetencesOptions {
  competence?: string;
  level?: string;
  blockId?: string | null;
  section?: CompetenceSectionTab;
}

const VALID_COMPETENCES: readonly CompetenceName[] = [
  'Concevoir',
  'Vérifier',
  'Maintenir',
  'Intégrer',
];

const VALID_LEVELS: readonly CompetenceFilterLevel[] = [
  'all',
  'BUT1',
  'BUT2',
  'BUT3',
];

const DEFAULT_ROUTE_STATE: PortfolioRouteState = {
  route: 'accueil',
  projectId: null,
  acCode: null,
  projectCategory: 'all',
  toolId: null,
  competenceFilter: 'all',
  levelFilter: 'all',
  blockId: null,
  section: 'all',
};

function normalizeProjectCategory(
  value: string | null
): ProjectFilterCategory {
  if (
    value === 'sae' ||
    value === 'naval' ||
    value === 'perso' ||
    value === 'all'
  ) {
    return value;
  }
  return 'all';
}

function normalizeCompetenceFilter(
  value: string | null
): CompetenceFilterName {
  if (!value || value === 'all') {
    return 'all';
  }
  const matched = VALID_COMPETENCES.find(
    (item) => item.toLowerCase() === value.toLowerCase()
  );
  return matched ?? 'all';
}

function normalizeLevelFilter(value: string | null): CompetenceFilterLevel {
  if (!value) {
    return 'all';
  }
  const upper = value.toUpperCase();
  if (upper === 'BUT1' || upper === 'BUT2' || upper === 'BUT3') {
    return upper;
  }
  if (value.toLowerCase() === 'all') {
    return 'all';
  }
  return VALID_LEVELS.includes(value as CompetenceFilterLevel)
    ? (value as CompetenceFilterLevel)
    : 'all';
}

function normalizeCompetenceSection(
  value: string | null
): CompetenceSectionTab {
  if (value === 'blocks' || value === 'tools' || value === 'all') {
    return value;
  }
  return 'all';
}

export function parsePortfolioHash(rawHash: string): PortfolioRouteState {
  const cleaned = rawHash.replace(/^#/, '');
  if (!cleaned || cleaned === '/') {
    return { ...DEFAULT_ROUTE_STATE };
  }

  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const segments = rawPath.split('/').filter(Boolean);
  const root = segments[0]?.toLowerCase() ?? 'accueil';
  const params = new URLSearchParams(rawQuery);

  switch (root) {
    case 'accueil':
      return { ...DEFAULT_ROUTE_STATE, route: 'accueil' };

    case 'projets': {
      const projectId = segments[1] ? decodeURIComponent(segments[1]) : null;
      return {
        ...DEFAULT_ROUTE_STATE,
        route: 'projets',
        projectId,
        projectCategory: normalizeProjectCategory(params.get('cat')),
        toolId: params.get('tool') ? decodeURIComponent(params.get('tool')!) : null,
      };
    }

    case 'competences': {
      const acCode = segments[1] ? decodeURIComponent(segments[1]) : null;
      return {
        ...DEFAULT_ROUTE_STATE,
        route: 'competences',
        acCode,
        competenceFilter: normalizeCompetenceFilter(params.get('comp')),
        levelFilter: normalizeLevelFilter(params.get('level')),
        blockId: params.get('block')
          ? decodeURIComponent(params.get('block')!)
          : null,
        section: normalizeCompetenceSection(params.get('tab')),
      };
    }

    case 'projets-perso':
      return {
        ...DEFAULT_ROUTE_STATE,
        route: 'projets',
        projectCategory: 'perso',
      };

    case 'contact':
      return { ...DEFAULT_ROUTE_STATE, route: 'contact' };

    default:
      return { ...DEFAULT_ROUTE_STATE };
  }
}

function buildRouteHash(route: NavRoute): string {
  switch (route) {
    case 'accueil':
      return '#/accueil';
    case 'projets':
      return '#/projets';
    case 'competences':
      return '#/competences';
    case 'contact':
      return '#/contact';
  }
}

function isMajorViewChanged(
  prev: PortfolioRouteState,
  next: PortfolioRouteState
): boolean {
  return (
    prev.route !== next.route ||
    prev.projectId !== next.projectId ||
    prev.acCode !== next.acCode
  );
}

export function usePortfolioRoute() {
  const [state, setState] = useState<PortfolioRouteState>(() => {
    if (typeof window === 'undefined') {
      return { ...DEFAULT_ROUTE_STATE };
    }
    return parsePortfolioHash(window.location.hash);
  });

  const currentHashRef = useRef<string>(
    typeof window !== 'undefined' && window.location.hash
      ? window.location.hash
      : '#/accueil'
  );
  const historyStackRef = useRef<string[]>([]);
  const isGoingBackRef = useRef<boolean>(false);
  const prevStateRef = useRef<PortfolioRouteState>(state);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/accueil');
      currentHashRef.current = '#/accueil';
    }

    const handleHashChange = () => {
      const newHash = window.location.hash || '#/accueil';
      if (!isGoingBackRef.current && currentHashRef.current !== newHash) {
        historyStackRef.current.push(currentHashRef.current);
        if (historyStackRef.current.length > 40) {
          historyStackRef.current.shift();
        }
      }
      isGoingBackRef.current = false;
      currentHashRef.current = newHash;

      const parsed = parsePortfolioHash(newHash);
      if (isMajorViewChanged(prevStateRef.current, parsed)) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      prevStateRef.current = parsed;
      setState(parsed);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToHash = useCallback((targetHash: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    const normalizedTarget = targetHash.startsWith('#')
      ? targetHash
      : `#${targetHash}`;

    if (window.location.hash === normalizedTarget) {
      const parsed = parsePortfolioHash(normalizedTarget);
      if (isMajorViewChanged(prevStateRef.current, parsed)) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (!parsed.projectId && !parsed.acCode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = normalizedTarget;
  }, []);

  const goHome = useCallback(() => {
    navigateToHash('#/accueil');
  }, [navigateToHash]);

  const goProjects = useCallback(
    (options?: GoProjectsOptions) => {
      const params = new URLSearchParams();
      if (options?.category && options.category !== 'all') {
        params.set('cat', options.category);
      }
      if (options?.toolId) {
        params.set('tool', options.toolId);
      }
      const query = params.toString();
      navigateToHash(query ? `#/projets?${query}` : '#/projets');
    },
    [navigateToHash]
  );

  const goProjectDetail = useCallback(
    (projectId: string) => {
      navigateToHash(`#/projets/${encodeURIComponent(projectId)}`);
    },
    [navigateToHash]
  );

  const goCompetences = useCallback(
    (options?: GoCompetencesOptions) => {
      const params = new URLSearchParams();
      if (options?.competence && options.competence !== 'all') {
        params.set('comp', options.competence);
      }
      if (options?.level && options.level !== 'all') {
        params.set('level', options.level);
      }
      if (options?.blockId) {
        params.set('block', options.blockId);
      }
      if (options?.section && options.section !== 'all') {
        params.set('tab', options.section);
      }
      const query = params.toString();
      navigateToHash(query ? `#/competences?${query}` : '#/competences');
    },
    [navigateToHash]
  );

  const goAcDetail = useCallback(
    (acCode: string) => {
      navigateToHash(`#/competences/${encodeURIComponent(acCode)}`);
    },
    [navigateToHash]
  );

  const goContact = useCallback(() => {
    navigateToHash('#/contact');
  }, [navigateToHash]);

  const goBack = useCallback(
    (fallbackRoute: NavRoute = 'accueil') => {
      if (typeof window === 'undefined') {
        return;
      }
      const previousHash = historyStackRef.current.pop();
      if (previousHash && previousHash !== window.location.hash) {
        isGoingBackRef.current = true;
        navigateToHash(previousHash);
        return;
      }
      navigateToHash(buildRouteHash(fallbackRoute));
    },
    [navigateToHash]
  );

  return {
    routeState: state,
    goHome,
    goProjects,
    goProjectDetail,
    goCompetences,
    goAcDetail,
    goContact,
    goBack,
  };
}
