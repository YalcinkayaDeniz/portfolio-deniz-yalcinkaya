import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CompetenceName,
  CompetenceSectionTab,
  NavRoute,
} from '../types/portfolio';
import { getBaseUrl } from '../utils/assetUrl';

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

export function buildAppHref(subpath: string): string {
  const base = getBaseUrl();
  const [rawPath, rawQuery = ''] = subpath.split('?');
  const cleanedPath = rawPath.replace(/^\/+|\/+$/g, '');
  const fullPath = cleanedPath ? `${base}${cleanedPath}/` : base;
  return rawQuery ? `${fullPath}?${rawQuery}` : fullPath;
}

function parseSegmentsAndParams(
  segments: string[],
  params: URLSearchParams
): PortfolioRouteState {
  const root = segments[0]?.toLowerCase() ?? 'accueil';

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
        toolId: params.get('tool')
          ? decodeURIComponent(params.get('tool')!)
          : null,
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

export function parsePortfolioHash(rawHash: string): PortfolioRouteState {
  const cleaned = rawHash.replace(/^#/, '');
  if (!cleaned || cleaned === '/') {
    return { ...DEFAULT_ROUTE_STATE };
  }
  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const segments = rawPath.split('/').filter(Boolean);
  const params = new URLSearchParams(rawQuery);
  return parseSegmentsAndParams(segments, params);
}

export function parsePortfolioLocation(
  pathname: string,
  search: string,
  hash = ''
): PortfolioRouteState {
  if (hash.startsWith('#/')) {
    return parsePortfolioHash(hash);
  }
  const base = getBaseUrl().replace(/\/+$/, '');
  let relPath = pathname;
  if (base && relPath.startsWith(base)) {
    relPath = relPath.slice(base.length);
  }
  const segments = relPath.split('/').filter(Boolean);
  if (segments.length === 0 || segments[0] === 'index.html') {
    return { ...DEFAULT_ROUTE_STATE };
  }
  const params = new URLSearchParams(search);
  return parseSegmentsAndParams(segments, params);
}

function stateToSubpath(state: PortfolioRouteState): string {
  if (state.route === 'projets') {
    if (state.projectId) {
      return `projets/${encodeURIComponent(state.projectId)}`;
    }
    const params = new URLSearchParams();
    if (state.projectCategory && state.projectCategory !== 'all') {
      params.set('cat', state.projectCategory);
    }
    if (state.toolId) {
      params.set('tool', state.toolId);
    }
    const q = params.toString();
    return q ? `projets?${q}` : 'projets';
  }

  if (state.route === 'competences') {
    if (state.acCode) {
      return `competences/${encodeURIComponent(state.acCode)}`;
    }
    const params = new URLSearchParams();
    if (state.competenceFilter !== 'all') {
      params.set('comp', state.competenceFilter);
    }
    if (state.levelFilter !== 'all') {
      params.set('level', state.levelFilter);
    }
    if (state.blockId) {
      params.set('block', state.blockId);
    }
    if (state.section !== 'all') {
      params.set('tab', state.section);
    }
    const q = params.toString();
    return q ? `competences?${q}` : 'competences';
  }

  if (state.route === 'contact') {
    return 'contact';
  }

  return '';
}

function buildRouteSubpath(route: NavRoute): string {
  switch (route) {
    case 'accueil':
      return '';
    case 'projets':
      return 'projets';
    case 'competences':
      return 'competences';
    case 'contact':
      return 'contact';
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
    return parsePortfolioLocation(
      window.location.pathname,
      window.location.search,
      window.location.hash
    );
  });

  const currentUrlRef = useRef<string>(
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}`
      : buildAppHref('')
  );
  const historyStackRef = useRef<string[]>([]);
  const isGoingBackRef = useRef<boolean>(false);
  const prevStateRef = useRef<PortfolioRouteState>(state);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    // Upgrade legacy hash routes (#/projets, #/competences/AC23.03, ...) to clean History URLs
    if (window.location.hash.startsWith('#/')) {
      const parsedFromHash = parsePortfolioHash(window.location.hash);
      const cleanUrl = buildAppHref(stateToSubpath(parsedFromHash));
      window.history.replaceState(null, '', cleanUrl);
      currentUrlRef.current = cleanUrl;
      prevStateRef.current = parsedFromHash;
      setState(parsedFromHash);
    }

    const syncFromLocation = () => {
      const nextUrl = `${window.location.pathname}${window.location.search}`;
      if (!isGoingBackRef.current && currentUrlRef.current !== nextUrl) {
        historyStackRef.current.push(currentUrlRef.current);
        if (historyStackRef.current.length > 40) {
          historyStackRef.current.shift();
        }
      }
      isGoingBackRef.current = false;
      currentUrlRef.current = nextUrl;

      const parsed = parsePortfolioLocation(
        window.location.pathname,
        window.location.search,
        window.location.hash
      );
      if (isMajorViewChanged(prevStateRef.current, parsed)) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      prevStateRef.current = parsed;
      setState(parsed);
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToSubpath = useCallback((subpath: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    const targetUrl = buildAppHref(subpath);
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (currentUrl === targetUrl && !window.location.hash) {
      const parsed = parsePortfolioLocation(targetUrl, '', '');
      if (isMajorViewChanged(prevStateRef.current, parsed)) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (!parsed.projectId && !parsed.acCode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (currentUrlRef.current !== targetUrl) {
      historyStackRef.current.push(currentUrlRef.current);
      if (historyStackRef.current.length > 40) {
        historyStackRef.current.shift();
      }
    }
    currentUrlRef.current = targetUrl;
    window.history.pushState(null, '', targetUrl);

    const [pathOnly, searchOnly = ''] = targetUrl.split('?');
    const parsed = parsePortfolioLocation(
      pathOnly,
      searchOnly ? `?${searchOnly}` : '',
      ''
    );
    if (isMajorViewChanged(prevStateRef.current, parsed)) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (!parsed.projectId && !parsed.acCode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    prevStateRef.current = parsed;
    setState(parsed);
  }, []);

  const goHome = useCallback(() => {
    navigateToSubpath('');
  }, [navigateToSubpath]);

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
      navigateToSubpath(query ? `projets?${query}` : 'projets');
    },
    [navigateToSubpath]
  );

  const goProjectDetail = useCallback(
    (projectId: string) => {
      navigateToSubpath(`projets/${encodeURIComponent(projectId)}`);
    },
    [navigateToSubpath]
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
      navigateToSubpath(query ? `competences?${query}` : 'competences');
    },
    [navigateToSubpath]
  );

  const goAcDetail = useCallback(
    (acCode: string) => {
      navigateToSubpath(`competences/${encodeURIComponent(acCode)}`);
    },
    [navigateToSubpath]
  );

  const goContact = useCallback(() => {
    navigateToSubpath('contact');
  }, [navigateToSubpath]);

  const goBack = useCallback(
    (fallbackRoute: NavRoute = 'accueil') => {
      if (typeof window === 'undefined') {
        return;
      }
      const previousUrl = historyStackRef.current.pop();
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (previousUrl && previousUrl !== currentUrl) {
        isGoingBackRef.current = true;
        currentUrlRef.current = previousUrl;
        window.history.pushState(null, '', previousUrl);
        const [pathOnly, searchOnly = ''] = previousUrl.split('?');
        const parsed = parsePortfolioLocation(
          pathOnly,
          searchOnly ? `?${searchOnly}` : '',
          ''
        );
        if (isMajorViewChanged(prevStateRef.current, parsed)) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        prevStateRef.current = parsed;
        setState(parsed);
        return;
      }
      navigateToSubpath(buildRouteSubpath(fallbackRoute));
    },
    [navigateToSubpath]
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
