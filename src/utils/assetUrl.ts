export function getBaseUrl(): string {
  const metaEnv = (
    import.meta as unknown as { env?: Record<string, string | undefined> }
  ).env;
  const globalProc = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process;

  const raw = metaEnv?.BASE_URL || globalProc?.env?.VITE_BASE_PATH || '/';
  if (raw === './' || raw === '.') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:|mailto:|data:|\/)/i.test(path)) return path;
  const clean = path.replace(/^\.\//, '');
  return `${getBaseUrl()}${clean}`;
}
