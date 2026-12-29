/** Shared catalogue rules for the browser and the read-only Worker. */
export const THEME_ID = /^[a-z][a-z0-9-]*$/;
export const THEME_VERSION = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
const VERSION = '(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)';
const ID = '[a-z][a-z0-9-]*';
const ARCHIVE_KEY = new RegExp(
  `^dist/versions/${ID}/(?:index\\.json|${VERSION}/(?:theme\\.muqun-theme|preview\\.(?:webp|png|jpe?g)))$`,
);
const FLAT_KEY = /^(?:dist\/)?(?:[a-z][a-z0-9-]*\.muqun-theme|previews\/[a-z][a-z0-9-]*\.(?:webp|png|jpe?g))$/;

export interface CatalogueIdentity {
  id: string;
  version?: unknown;
  package?: unknown;
  history?: unknown;
  preview?: unknown;
  updatedAt?: unknown;
  publishedAt?: unknown;
}

/** Only public theme objects can become R2 keys; never arbitrary bucket paths. */
export function catalogueObjectKey(path: string): string | null {
  if (path === '' || path === 'index.json') return 'index.json';
  if (ARCHIVE_KEY.test(path)) return path;
  if (!FLAT_KEY.test(path)) return null;
  return path.startsWith('dist/') ? path : `dist/${path}`;
}

export function archiveDirectory(entry: CatalogueIdentity): string | undefined {
  return THEME_ID.test(entry.id) && typeof entry.version === 'string' && THEME_VERSION.test(entry.version)
    ? `dist/versions/${entry.id}/${entry.version}`
    : undefined;
}

export function packagePath(entry: CatalogueIdentity): string | undefined {
  if (!THEME_ID.test(entry.id)) return undefined;
  if (entry.package === `dist/${entry.id}.muqun-theme`) return entry.package;
  const directory = archiveDirectory(entry);
  return directory && entry.package === `${directory}/theme.muqun-theme` ? entry.package : undefined;
}

/** History-aware catalogues guarantee the latest immutable package already exists. */
export function packageDownloadPath(entry: CatalogueIdentity): string | undefined {
  const path = packagePath(entry);
  const directory = archiveDirectory(entry);
  return path && directory && historyPath(entry) ? `${directory}/theme.muqun-theme` : path;
}

/** Absolute legacy cover URLs are rebuilt locally, never fetched on another host. */
export function previewPath(entry: CatalogueIdentity): string | undefined {
  if (typeof entry.preview !== 'string' || entry.preview.length > 2048) return undefined;
  let path = entry.preview;
  if (/^https:/i.test(path)) {
    let url: URL;
    try {
      url = new URL(path);
    } catch {
      return undefined;
    }
    if (url.username || url.password || url.search || url.hash || !url.pathname.startsWith('/api/themes/'))
      return undefined;
    path = url.pathname.slice('/api/themes/'.length);
  }
  const key = catalogueObjectKey(path);
  if (!key) return undefined;
  if (/^dist\/previews\/[a-z][a-z0-9-]*\.(?:webp|png|jpe?g)$/.test(key)) return key;
  const directory = archiveDirectory(entry);
  return directory && key.startsWith(`${directory}/preview.`) ? key : undefined;
}

export function historyPath(entry: { id: string; history?: unknown }): string | undefined {
  return THEME_ID.test(entry.id) && entry.history === `dist/versions/${entry.id}/index.json`
    ? entry.history
    : undefined;
}

function timestamp(value: unknown): number | undefined {
  if (typeof value !== 'string') return undefined;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** Unknown dates sort last; equal dates keep the old, predictable id ordering. */
export function newestThemeFirst(a: CatalogueIdentity, b: CatalogueIdentity): number {
  const date = (entry: CatalogueIdentity) => timestamp(entry.updatedAt) ?? timestamp(entry.publishedAt) ?? 0;
  return date(b) - date(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

export function newestVersionFirst(a: { version: string }, b: { version: string }): number {
  const left = a.version.split('.');
  const right = b.version.split('.');
  for (let i = 0; i < 3; i++) {
    // Decimal length/lexical comparison avoids losing precision on large components.
    const difference = right[i].length - left[i].length || right[i].localeCompare(left[i]);
    if (difference) return difference;
  }
  return 0;
}

export function publicObjectPath(path: string): string {
  return path.startsWith('dist/versions/') ? path : path.replace(/^dist\//, '');
}
