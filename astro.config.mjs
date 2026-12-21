// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { muqunThemesDevSource } from './scripts/themes-dev-source.mjs';
import { localizedPath, siteLocaleCodes } from './src/lib/locales.ts';

/**
 * Static output, on purpose.
 *
 * The old site ran `output: 'server'` with a Node adapter, and the only thing
 * on this half of it that needed a server was `/gateway.sh` -- one 302. That
 * lives in `worker/index.ts` now, so every page here prerenders and the whole
 * site is a directory of files on Cloudflare's edge. No adapter, no container,
 * no origin to keep alive.
 *
 * `prefixDefaultLocale: false` means English is served unprefixed (`/`) and the
 * other seven carry their tag (`/ja/`). `fallbackType: 'rewrite'` keeps the
 * locale in the URL when a page has no translation yet, rather than bouncing
 * the reader to English and losing their place.
 *
 * Deliberately no `i18n.fallback` map: on the old site that prerendered a
 * locale x locale cross product of a docs tree and produced hundreds of phantom
 * pages. The worker does the fallback instead, where it costs nothing.
 */
export default defineConfig({
  site: 'https://muqun.dev',
  integrations: [react()],
  trailingSlash: 'always',
  redirects: Object.fromEntries(
    siteLocaleCodes.flatMap((locale) => [
      [
        localizedPath('/desktop', locale),
        `${localizedPath('/', locale)}#install`,
      ],
      [
        localizedPath('/desktop/guide', locale),
        `${localizedPath('/support', locale)}#desktop`,
      ],
    ]),
  ),
  i18n: {
    defaultLocale: 'en',
    locales: [
      'en',
      'zh-CN',
      'zh-TW',
      'ja',
      'ko',
      'de',
      'fr',
      'es',
      'pt',
      'ru',
      'vi',
      'th',
    ],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    // One stylesheet inlined rather than fetched: the whole of this site's CSS
    // is smaller than the round trip that would fetch it.
    inlineStylesheets: 'always',
  },
  vite: {
    // The second plugin is dev-only by construction: it serves the theme
    // gallery's data from a fixture or through a token while the themes
    // repository is private, and defines its one constant `null` for a build.
    plugins: [
      tailwindcss(),
      muqunThemesDevSource(),
      {
        name: 'theme-detail-dev-routes',
        configureServer(server) {
          // Match the production Worker's gallery rewrite for direct links.
          server.middlewares.use((req, _res, next) => {
            const url = new URL(req.url ?? '/', 'http://localhost');
            const detail =
              /^((?:\/[a-z]{2}(?:-[A-Z]{2})?)?\/themes)\/([a-z][a-z0-9-]*)\/?$/.exec(
                url.pathname,
              );
            if (detail && detail[2] !== 'preview') {
              req.url = `${detail[1]}/${url.search}`;
            }
            next();
          });
        },
      },
      {
        name: 'separate-build-and-preview-caches',
        config: (_config, { command }) => {
          // Astro also starts Vite in "serve" mode while building. Isolating
          // only by Vite's command lets production JSX overwrite the dev cache.
          const task =
            process.argv.find((arg) =>
              ['dev', 'build', 'check', 'sync', 'preview'].includes(arg),
            ) ?? command;
          return { cacheDir: `node_modules/.vite-${task}-${command}` };
        },
      },
    ],
  },
});
