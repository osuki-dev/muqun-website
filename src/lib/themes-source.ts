/**
 * Where the gallery's data comes from. The one file to change if it moves.
 *
 * Catalogue fetches all use the same trusted base URL:
 *
 *   <base>index.json                 the list, written by `muqun-theme build`
 *   <base>dist/<id>.muqun-theme      one package, read by `theme-package.ts`
 *   <base>dist/previews/<id>.<ext>   a theme's cover, when the index names one
 *   <base>dist/versions/<id>/index.json   immutable release references
 *   <base>dist/versions/<id>/<version>/…  pinned package and cover
 *
 * In production `<base>` is this site's own `/api/themes/`: the Worker in
 * `worker/index.ts` serves an R2 bucket that the themes repository's CI
 * fills after every merge. Same origin, so no CORS, no GitHub token, and no
 * dependency on whether that repository is public. The CLI's `list` and the
 * app read the same address, so there is one catalogue, not one per reader.
 * The index carries everything a card needs -- name, description, tags,
 * size -- so nothing is unzipped until a preview is actually on screen.
 *
 * ── Local development ────────────────────────────────────────────────────────
 * `astro dev` does not run the Worker, so a relative `/api/themes/` would hit
 * nothing. With no configuration, dev reads the production API. Otherwise
 * `scripts/themes-dev-source.mjs` serves `/__muqun-themes/` from a fixture
 * directory or by proxying GitHub with a token it reads from the environment,
 * and swaps `__MUQUN_THEMES_DEV_BASE__` in; a production build always defines
 * it `null`.
 * ────────────────────────────────────────────────────────────────────────────
 */
import { themesApiBase, themesSourceBase } from './muqun-links';
import {
  archiveDirectory,
  historyPath,
  newestThemeFirst,
  newestVersionFirst,
  packagePath,
  packageDownloadPath,
  previewPath,
  publicObjectPath,
  THEME_ID,
} from './theme-catalogue-contract';

declare const __MUQUN_THEMES_DEV_BASE__: string | null;

const base: string = __MUQUN_THEMES_DEV_BASE__ ?? themesApiBase;

/** One row of `index.json`. The optional fields are the manifest's own. */
export interface ThemeIndexEntry {
  id: string;
  name: string;
  version: string;
  updatedAt?: string;
  publishedAt?: string;
  history?: string;
  author?: string;
  license?: string;
  source?: string;
  description?: string;
  tags?: string[];
  minAppVersion?: string;
  /** Repository-relative flat package or immutable versioned package. */
  package: string;
  /**
   * The theme's cover: the image the manifest names as its `preview` asset,
   * copied out of the package at build time and published beside it, so a
   * card can show a theme before downloading it. 1024x640, 8:5, in the format
   * the pack ships it -- the same picture, not a second one. Absent, and only
   * absent, for a theme that ships no cover; never `null` and never empty.
   *
   * This is not the manifest's `preview`, which is an asset id naming a file
   * *inside* the pack. This one is an address: either the repository-relative
   * `dist/previews/<id>.<webp|png|jpg>` that `muqun-theme build` writes, or
   * that same file as an absolute `https` URL on the catalogue's own base.
   * Both are read; immutable `dist/versions/<id>/<version>/preview.<ext>` covers are also supported.
   */
  preview?: string;
  bytes: number;
  sha256?: string;
  assets?: number;
}

export interface ThemeIndex {
  format: 'muqun-themes-index';
  themes: ThemeIndexEntry[];
}

export class ThemeSourceError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ThemeSourceError';
  }
}

export function themeIndexUrl(): string {
  return `${base}index.json`;
}

function objectUrl(path: string): string {
  return `${base}${__MUQUN_THEMES_DEV_BASE__ ? path : publicObjectPath(path)}`;
}

export function themePackageUrl(entry: ThemeIndexEntry): string {
  const path = packageDownloadPath(entry);
  if (!path) throw new ThemeSourceError('Invalid theme package path');
  return objectUrl(path);
}

export function themePreviewUrl(entry: ThemeIndexEntry): string | undefined {
  const path = previewPath(entry);
  return path ? objectUrl(path) : undefined;
}

export function themePackageIdentity(entry: ThemeIndexEntry): string {
  return JSON.stringify([entry.id, entry.version, packageDownloadPath(entry), entry.sha256 ?? '']);
}

/** The theme's authored source in the repository (on `main`), for the "source" link. */
export function themeSourceUrl(entry: ThemeIndexEntry): string {
  return `${themesSourceBase}${entry.id}`;
}

function isEntry(value: unknown): value is ThemeIndexEntry {
  if (typeof value !== 'object' || value === null) return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === 'string' &&
    THEME_ID.test(row.id) &&
    typeof row.name === 'string' &&
    typeof row.version === 'string' &&
    typeof row.package === 'string' &&
    packagePath(row as unknown as ThemeIndexEntry) !== undefined &&
    typeof row.bytes === 'number' &&
    Number.isSafeInteger(row.bytes) &&
    row.bytes > 0
  );
}

export async function loadThemeIndex(signal?: AbortSignal): Promise<ThemeIndexEntry[]> {
  const response = await fetch(themeIndexUrl(), { signal, cache: 'no-cache' });
  if (!response.ok) throw new ThemeSourceError(`index.json: HTTP ${response.status}`, response.status);
  const data: unknown = await readBoundedJson(response);
  if (
    typeof data !== 'object' ||
    data === null ||
    (data as ThemeIndex).format !== 'muqun-themes-index' ||
    !Array.isArray((data as ThemeIndex).themes)
  ) {
    throw new ThemeSourceError('index.json is not a muqun-themes-index');
  }
  // Rows that fail the shape are dropped, not fatal: one bad entry should
  // not take the gallery down with it. A `preview` that names no file this
  // API would serve is dropped from its row the same way -- the card then
  // draws the theme from its package, as it would for a theme with none.
  // New and updated releases lead the gallery, with stable ordering for legacy rows.
  return (data as ThemeIndex).themes
    .filter(isEntry)
    .map((entry) => {
      if (entry.preview === undefined || previewPath(entry) !== undefined) return entry;
      const { preview: _preview, ...rest } = entry;
      return rest;
    })
    .sort(newestThemeFirst);
}

export async function loadThemePackageBytes(entry: ThemeIndexEntry, signal?: AbortSignal): Promise<Uint8Array> {
  const response = await fetch(themePackageUrl(entry), { signal });
  if (!response.ok) throw new ThemeSourceError(`${entry.package}: HTTP ${response.status}`, response.status);
  return new Uint8Array(await response.arrayBuffer());
}

/** Read even chunked responses within a byte budget before parsing JSON. */
export async function readBoundedJson(response: Response, limit = 1024 * 1024): Promise<unknown> {
  const length = response.headers.get('Content-Length');
  if (length !== null && Number(length) > limit) {
    await response.body?.cancel();
    throw new ThemeSourceError('Theme index exceeds the size limit');
  }
  const reader = response.body?.getReader();
  if (!reader) throw new ThemeSourceError('Theme index is empty');
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) throw new ThemeSourceError('Theme index exceeds the size limit');
      chunks.push(value);
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

export function parseThemeHistory(data: unknown, entry: ThemeIndexEntry): ThemeIndexEntry[] {
  if (typeof data !== 'object' || data === null) throw new ThemeSourceError('Invalid theme history');
  const index = data as ThemeIndex;
  if (index.format !== 'muqun-themes-index' || !Array.isArray(index.themes) || index.themes.length > 512) {
    throw new ThemeSourceError('Invalid theme history');
  }
  const versions = new Set<string>();
  const rows = index.themes.map((row) => {
    if (
      !isEntry(row) ||
      row.id !== entry.id ||
      !archiveDirectory(row) ||
      row.package !== `${archiveDirectory(row)}/theme.muqun-theme` ||
      versions.has(row.version)
    ) {
      throw new ThemeSourceError('Theme history has an invalid or repeated release');
    }
    if (row.preview !== undefined && !previewPath(row)?.startsWith(`${archiveDirectory(row)}/preview.`)) {
      throw new ThemeSourceError('Theme history has an invalid preview');
    }
    versions.add(row.version);
    return row;
  });
  return rows.sort(newestVersionFirst);
}

export async function loadThemeHistory(entry: ThemeIndexEntry, signal?: AbortSignal): Promise<ThemeIndexEntry[]> {
  if (!entry.history) return [entry];
  const path = historyPath(entry);
  if (!path) throw new ThemeSourceError('Invalid theme history path');
  // Redirects cannot turn a catalogue reference into an external request.
  const response = await fetch(objectUrl(path), {
    signal,
    cache: 'no-cache',
    redirect: 'error',
  });
  if (!response.ok) throw new ThemeSourceError(`Theme history: HTTP ${response.status}`, response.status);
  const rows = parseThemeHistory(await readBoundedJson(response), entry);
  // A newly published latest index may reach a cache before its history index.
  return rows.some((row) => row.version === entry.version) ? rows : [entry, ...rows];
}
