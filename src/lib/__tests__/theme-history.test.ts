import { afterEach, expect, test } from 'bun:test';
import worker from '../../../worker/index';
import { describeEntry, indexRows } from '../../../worker/themes-catalogue';
import { catalogueObjectKey, packagePath, previewPath } from '../theme-catalogue-contract';

(globalThis as typeof globalThis & { __MUQUN_THEMES_DEV_BASE__: null }).__MUQUN_THEMES_DEV_BASE__ = null;
const { loadThemeHistory, loadThemeIndex, parseThemeHistory, readBoundedJson, themePackageUrl, themePreviewUrl } =
  await import('../themes-source');
const originalFetch = globalThis.fetch;
const originalCaches = Object.getOwnPropertyDescriptor(globalThis, 'caches');
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalCaches) Object.defineProperty(globalThis, 'caches', originalCaches);
  else Reflect.deleteProperty(globalThis, 'caches');
});

const release = (version = '1.2.0') => ({
  id: 'voyage',
  name: 'Voyage',
  version,
  bytes: 100,
  package: `dist/versions/voyage/${version}/theme.muqun-theme`,
  preview: `dist/versions/voyage/${version}/preview.webp`,
  history: 'dist/versions/voyage/index.json',
});
const index = (themes: unknown[]) => ({ format: 'muqun-themes-index', themes });

function serve(files: Record<string, string>) {
  const reads: string[] = [];
  Object.defineProperty(globalThis, 'caches', {
    configurable: true,
    value: {
      default: {
        match: async () => undefined,
        put: async () => undefined,
      },
    },
  });
  const env = {
    THEMES: {
      get: async (key: string) => {
        reads.push(key);
        if (!(key in files)) return null;
        return {
          body: new Response(files[key]).body,
          uploaded: new Date('2026-12-28T00:00:00Z'),
          size: new TextEncoder().encode(files[key]).length,
          httpEtag: '"test"',
        };
      },
    },
  } as unknown as Parameters<typeof worker.fetch>[1];
  const ctx = { waitUntil: (_promise: Promise<unknown>) => {} } as ExecutionContext;
  return {
    reads,
    request: (path: string, init?: RequestInit) =>
      worker.fetch(new Request(`https://muqun.dev/api/themes/${path}`, init), env, ctx),
  };
}

test('updated releases lead both browser gallery and API pages with stable legacy fallback', async () => {
  const rows = [
    { ...release(), id: 'older', package: 'dist/older.muqun-theme', updatedAt: '2026-12-01T00:00:00Z' },
    { ...release(), id: 'newer', package: 'dist/newer.muqun-theme', updatedAt: '2026-12-28T00:00:00Z' },
    {
      ...release(),
      id: 'legacy',
      package: 'dist/legacy.muqun-theme',
      updatedAt: 'invalid',
      publishedAt: '2026-12-10T00:00:00Z',
    },
    { ...release(), id: 'unknown', package: 'dist/unknown.muqun-theme' },
  ];
  const sorted = ['newer', 'legacy', 'older', 'unknown'];
  expect(indexRows(index(rows))?.map((row) => row.id)).toEqual(sorted);
  globalThis.fetch = (async () => Response.json(index(rows))) as unknown as typeof fetch;
  expect((await loadThemeIndex()).map((row) => row.id)).toEqual(sorted);
  const api = serve({ 'index.json': JSON.stringify(index(rows)) });
  const page = (await (await api.request('?page=1&per_page=2')).json()) as { themes: { id: string }[] };
  expect(page.themes.map((row) => row.id)).toEqual(sorted.slice(0, 2));
});

test('versioned URLs keep the selected release while flat package and preview links keep working', () => {
  const archived = release('1.0.0');
  expect(themePackageUrl(archived)).toBe('https://muqun.dev/api/themes/dist/versions/voyage/1.0.0/theme.muqun-theme');
  expect(themePreviewUrl(archived)).toBe('https://muqun.dev/api/themes/dist/versions/voyage/1.0.0/preview.webp');
  const described = describeEntry(archived, 'https://muqun.dev');
  expect(described.url).toBe(themePackageUrl(archived));
  expect(described.previewUrl).toBe(themePreviewUrl(archived));
  const flat = { ...archived, history: undefined, package: 'dist/voyage.muqun-theme', preview: 'dist/previews/voyage.webp' };
  expect(themePackageUrl(flat)).toBe('https://muqun.dev/api/themes/voyage.muqun-theme');
  expect(themePreviewUrl(flat)).toBe('https://muqun.dev/api/themes/previews/voyage.webp');
  expect(themePackageUrl({ ...flat, history: archived.history })).toBe(themePackageUrl(archived));
  expect(describeEntry({ ...flat, history: archived.history }, 'https://muqun.dev').url).toBe(themePackageUrl(archived));
  expect(packagePath({ ...archived, package: release('2.0.0').package })).toBeUndefined();
  expect(previewPath({ ...archived, preview: release('2.0.0').preview })).toBeUndefined();
});

test('history sorts numeric versions, refuses foreign identities, duplicate releases and mutable artifacts', () => {
  const latest = release('1.10.0');
  expect(parseThemeHistory(index([release('1.2.0'), latest]), latest).map((row) => row.version)).toEqual([
    '1.10.0',
    '1.2.0',
  ]);
  for (const rows of [
    [latest, latest],
    [{ ...latest, id: 'another' }],
    [{ ...latest, package: 'dist/voyage.muqun-theme' }],
    [{ ...latest, preview: release('1.2.0').preview }],
    [{ ...latest, version: '1.010.0' }],
    Array.from({ length: 513 }, () => latest),
  ])
    expect(() => parseThemeHistory(index(rows), latest)).toThrow();
});

test('history requests are bounded and local; a stale history index does not hide the current release', async () => {
  const latest = release('2.0.0');
  let requested = '';
  let mode: RequestRedirect | undefined;
  globalThis.fetch = (async (input: RequestInfo | URL, options?: RequestInit) => {
    requested = String(input);
    mode = options?.redirect;
    return Response.json(index([release('1.0.0')]));
  }) as unknown as typeof fetch;
  expect((await loadThemeHistory(latest)).map((row) => row.version)).toEqual(['2.0.0', '1.0.0']);
  expect(requested).toBe('https://muqun.dev/api/themes/dist/versions/voyage/index.json');
  expect(mode).toBe('error');
  requested = '';
  await expect(loadThemeHistory({ ...latest, history: 'https://other.example/index.json' })).rejects.toThrow();
  expect(requested).toBe('');
  await expect(readBoundedJson(new Response('123456789'), 8)).rejects.toThrow('size limit');
  await expect(readBoundedJson(new Response('{}', { headers: { 'Content-Length': '100' } }), 8)).rejects.toThrow(
    'size limit',
  );
  await expect(readBoundedJson(new Response('{broken}'))).rejects.toThrow();
});

test('Worker serves historical JSON, cover and package with distinct content and cache policies', async () => {
  const entry = release();
  const api = serve({
    [entry.history]: JSON.stringify(index([entry])),
    [entry.preview]: 'image',
    [entry.package]: 'zip',
    'dist/voyage.muqun-theme': 'legacy zip',
  });
  const history = await api.request(entry.history);
  expect(history.headers.get('Content-Type')).toContain('application/json');
  expect(history.headers.get('Cache-Control')).toContain('must-revalidate');
  expect(await history.json() as unknown).toEqual(index([entry]));
  const cover = await api.request(entry.preview);
  expect(cover.headers.get('Content-Type')).toBe('image/webp');
  expect(cover.headers.get('Cache-Control')).toContain('immutable');
  expect(cover.headers.get('Content-Disposition')).toBeNull();
  const pack = await api.request(entry.package);
  expect(pack.headers.get('Content-Type')).toBe('application/zip');
  expect(pack.headers.get('Content-Disposition')).toContain('voyage-1.2.0.muqun-theme');
  expect(await pack.text()).toBe('zip');
  expect((await api.request(entry.package, { headers: { 'If-None-Match': '"test"' } })).status).toBe(304);
  expect(await (await api.request(entry.package, { method: 'HEAD' })).text()).toBe('');
  const legacy = await api.request('voyage.muqun-theme');
  expect(legacy.headers.get('Cache-Control')).not.toContain('immutable');
  expect(await legacy.text()).toBe('legacy zip');
});

test('unsupported archive objects and encoded traversal never reach the bucket', async () => {
  const api = serve({});
  for (const path of [
    'dist/versions/voyage/1.0.0/manifest.json',
    'dist/versions/voyage/01.0.0/theme.muqun-theme',
    'dist/versions/voyage/1.0.0/preview.svg',
    'dist/versions/voyage/%2e%2e%2fsecret',
    'dist/versions/voyage/1.0.0/theme.muqun-theme/secret',
    'dist/versions/voyage/1.0.0/preview.webp%00',
  ]) {
    expect(catalogueObjectKey(path)).toBeNull();
    expect((await api.request(path)).status).toBe(404);
  }
  expect(api.reads).toEqual([]);
});


test('mutable package aliases bypass previously cached versions and revalidate against R2', async () => {
  const api = serve({ 'dist/voyage.muqun-theme': 'current release' });
  let cacheReads = 0;
  let cacheWrites = 0;
  Object.defineProperty(globalThis, 'caches', { configurable: true, value: { default: {
    match: async () => { cacheReads++; return new Response('stale release'); },
    put: async () => { cacheWrites++; },
  } } });
  const response = await api.request('voyage.muqun-theme');
  expect(await response.text()).toBe('current release');
  expect(response.headers.get('Cache-Control')).toBe('no-cache');
  expect(cacheReads).toBe(0);
  expect(cacheWrites).toBe(0);
  expect(api.reads).toEqual(['dist/voyage.muqun-theme']);
  expect((await api.request('voyage.muqun-theme', { headers: { 'If-None-Match': '"test"' } })).status).toBe(304);
});
