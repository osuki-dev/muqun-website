import { expect, test } from 'bun:test';
import worker from '../../../worker/index';

const base = 'https://muqun.dev/api/releases/desktop/';
const tag = 'desktop-v1.4.3-preview.7';

function fixture(files: Record<string, string>, productUrl = base) {
  const bucket = {
    async head(key: string) {
      if (!Object.hasOwn(files, key)) return null;
      return { size: new TextEncoder().encode(files[key]).length, etag: 'fixture', httpEtag: '"fixture"' };
    },
    async get(key: string) {
      const info = await this.head(key);
      return info && { ...info, body: new Response(files[key]).body, json: () => JSON.parse(files[key]) };
    },
  };
  return (path: string, init?: RequestInit) => worker.fetch(
    new Request(productUrl + path, init), { THEMES: bucket } as unknown as Parameters<typeof worker.fetch>[1],
    {} as ExecutionContext,
  );
}

test('empty channels, missing storage, and wrong-channel metadata have distinct results', async () => {
  const request = fixture({
    'desktop/channels/preview.json': JSON.stringify({ channel: 'preview', version: '1.4.3' }),
  });
  expect(await (await request('stable')).json() as {channel: string; version: string | null}).toEqual({ channel: 'stable', version: null });
  expect((await request('preview')).status).toBe(502);
  expect((await request('nightly')).status).toBe(404);
  expect((await request('stable', { method: 'POST' })).status).toBe(405);
  const brokenStorage = await worker.fetch(new Request(base + 'stable'),
    { THEMES: { get: async () => { throw new Error('R2 unavailable'); } } } as unknown as Parameters<typeof worker.fetch>[1],
    {} as ExecutionContext);
  expect(brokenStorage.status).toBe(502);
});

test('installer can resolve the channel, pinned manifest, archive and matching checksum from the shared bucket', async () => {
  const channel = { channel: 'preview', version: '1.4.3-preview.7' };
  const archive = 'muqun-desktop-linux-x86_64.tar.gz';
  const payload = 'desktop-fixture';
  const sha256 = new Bun.CryptoHasher('sha256').update(payload).digest('hex');
  const sidecar = sha256 + '  ' + archive;
  const sidecarHash = new Bun.CryptoHasher('sha256').update(sidecar).digest('hex');
  const manifest = { ...channel, tag, assets: [
    { name: archive, size: payload.length, sha256 },
    { name: archive + '.sha256', size: sidecar.length, sha256: sidecarHash },
  ] };
  const request = fixture({
    'desktop/channels/preview.json': JSON.stringify(channel),
    [`desktop/releases/${tag}/manifest.json`]: JSON.stringify(manifest),
    [`desktop/releases/${tag}/${archive}`]: payload,
    [`desktop/releases/${tag}/${archive}.sha256`]: sidecar,
    [`desktop/releases/${tag}/secrets.json`]: 'hidden',
    [`desktop/releases/${tag}/muqun-desktop-windows-x86_64.zip`]: 'windows',
  });
  const latest = await (await request('preview')).json() as typeof channel;
  expect(await (await request('preview/version')).text()).toBe(channel.version + '\n');
  const pinned = await (await request(`desktop-v${latest.version}/manifest.json`)).json() as typeof manifest;
  const url = `${pinned.tag}/${pinned.assets[0].name}`;
  expect(await (await request(url + '.metadata')).text()).toBe(`${payload.length} ${sha256} ${sidecar.length} ${sidecarHash}\n`);
  const binary = await request(url);
  expect(binary.status).toBe(200);
  expect(binary.headers.get('Content-Type')).toBe('application/gzip');
  expect(new Bun.CryptoHasher('sha256').update(await binary.arrayBuffer()).digest('hex')).toBe(pinned.assets[0].sha256);
  expect((await (await request(url + '.sha256')).text()).split(' ')[0]).toBe(sha256);
  const head = await request(url, { method: 'HEAD' });
  expect(head.headers.get('Content-Length')).toBe(String(payload.length));
  expect(await head.text()).toBe('');
  expect((await request(url, { headers: { 'If-None-Match': head.headers.get('ETag')! } })).status).toBe(304);
  expect((await request(`${tag}/secrets.json`)).status).toBe(404);
  expect((await request(`${tag}/muqun-desktop-windows-x86_64.zip`)).headers.get('Content-Type')).toBe('application/zip');
  expect((await request(`${tag}/muqun-desktop-1.3.0-macos-arm64.zip`)).status).toBe(404);
});

test('shell metadata rejects conflicting manifest entries and preserves product boundaries', async () => {
  const archive = 'muqun-desktop-linux-x86_64.tar.gz';
  const asset = { name: archive, size: 1024, sha256: 'a'.repeat(64) };
  const checksum = { name: archive + '.sha256', size: 97, sha256: 'a'.repeat(64) };
  const manifest = { tag, channel: 'preview', version: tag.slice(9), assets: [asset, checksum] };
  for (const invalid of [
    { ...manifest, tag: 'desktop-v2.0.0' }, { ...manifest, channel: 'stable' },
    { ...manifest, assets: [asset] }, { ...manifest, assets: [asset, checksum, checksum] },
    { ...manifest, assets: [asset, { ...checksum, size: 1025 }] },
    { ...manifest, assets: [{ ...asset, sha256: 'malformed' }, checksum] },
  ]) {
    const request = fixture({ [`desktop/releases/${tag}/manifest.json`]: JSON.stringify(invalid) });
    expect((await request(`${tag}/${archive}.metadata`)).status).toBe(502);
  }
  expect((await fixture({})(`${tag}/not-an-archive.metadata`)).status).toBe(404);
});

test('Gateway channels resolve independently and expose only Gateway release objects', async () => {
  const archive = 'muqun-gateway-aarch64-apple-darwin';
  const version = '1.4.3-preview.7';
  const gateway = fixture({
    'desktop/channels/stable.json': JSON.stringify({ channel: 'stable', version: '1.4.3' }),
    'gateway/channels/preview.json': JSON.stringify({ channel: 'preview', version }),
    [`gateway/releases/v${version}/${archive}`]: 'binary',
    [`gateway/releases/v${version}/${archive}.sha256`]: 'checksum',
    [`gateway/releases/v${version}/muqun-desktop-linux-x86_64.tar.gz`]: 'wrong product',
    [`gateway/releases/v${version}/muqun-gateway-x86_64-pc-windows-msvc.exe.sha256`]: 'windows checksum',
  }, 'https://muqun.dev/api/releases/gateway/');
  expect((await gateway('stable/version')).status).toBe(404);
  expect(await (await gateway('preview/version')).text()).toBe(version + '\n');
  const pointer = await (await gateway('preview')).json() as { channel: string; version: string };
  expect(pointer).toEqual({ channel: 'preview', version });
  const binary = await gateway(`v${version}/${archive}`);
  expect(binary.headers.get('Content-Type')).toBe('application/octet-stream');
  expect(await binary.text()).toBe('binary');
  expect(await (await gateway(`v${version}/${archive}.sha256`)).text()).toBe('checksum');
  expect((await gateway(`v${version}/muqun-desktop-linux-x86_64.tar.gz`)).status).toBe(404);
  expect(await (await gateway(`v${version}/muqun-gateway-x86_64-pc-windows-msvc.exe.sha256`)).text()).toBe('windows checksum');
});

test('Windows installer routes: Gateway redirects to its script, Desktop never pipes an HTML fallback into iex', async () => {
  const serve = (assetBody: string) => (path: string) => worker.fetch(new Request('https://muqun.dev' + path),
    { ASSETS: { fetch: async () => new Response(assetBody) } } as unknown as Parameters<typeof worker.fetch>[1],
    {} as ExecutionContext);
  const gateway = await serve('')('/gateway.ps1');
  expect(gateway.status).toBe(302);
  expect(gateway.headers.get('Location')).toBe('https://raw.githubusercontent.com/osuki-dev/muqun-desktop/main/install.ps1');
  const script = '#!/usr/bin/env pwsh\nWrite-Output ok\n';
  expect(await (await serve(script)('/desktop.ps1')).text()).toBe(script);
  expect((await serve('<!doctype html>')('/desktop.ps1')).status).toBe(503);
  expect((await serve(script)('/desktop.sh')).status).toBe(503);
});
