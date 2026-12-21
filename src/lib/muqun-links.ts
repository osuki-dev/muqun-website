/**
 * Every outbound link Muqun's pages depend on, in one place.
 *
 * The repositories moved to the `osuki-dev` org on 2026-07-29, before the 1.2.0
 * submission rather than after it -- the footer, the npm scope and the platform
 * SDK were already there, and asking people to pipe a shell script from a
 * personal account into their terminal sat badly on a page whose argument is
 * "no relay, no account, your machine".
 *
 * GitHub keeps redirecting the old paths, but everything published from here
 * names the new owner directly: a `curl | sh` that quietly redirects is exactly
 * what a careful reader will refuse to run.
 */

import { themesRepoConfig } from './themes-repo';

const GITHUB_OWNER = 'osuki-dev';

/**
 * The repository, named once. It holds the Gateway and Desktop, and was
 * renamed from `muqun-gateway` to `muqun-desktop` on 2026-12-21; GitHub
 * redirects the old paths, which is precisely the reason above for not
 * publishing them.
 */
const GITHUB_REPO = 'muqun-desktop';

/**
 * The header and footer "GitHub" links. Gateway and Desktop are the public
 * half of Muqun; the app's source is private, and `osuki-dev/muqun-app` holds
 * only a README and the issue forms (see `feedbackIssueUrl`).
 */
export const gatewayRepoUrl = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;

/**
 * Where the installer actually lives. Both published addresses 302 here.
 *
 * Kept exported even though nothing on this site reads it: it is the fact that
 * makes the redirect in `worker/index.ts` checkable, and the one thing a
 * careful reader wants after `curl -I` on the address they were given.
 */
export const gatewayInstallSourceUrl = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/install.sh`;

/**
 * The address people are asked to paste.
 *
 * It is our own, and it 302s straight to the file in the repo — see
 * `worker/index.ts`, which is the only server-side code on this domain. At the
 * root rather than under a product segment, because this domain is the product:
 * `/muqun/gateway.sh` on a site called muqun.dev says the word twice.
 *
 * Publishing the raw.githubusercontent address directly would bake the account
 * name into a command that ends up in blog posts, chat logs and shell
 * histories, and the next move of the repository would then break every copy
 * of it.
 *
 * Serving a duplicate of the script here instead of redirecting would be worse
 * again: two copies that can drift, and us as the distribution point for a file
 * GitHub already hosts.
 *
 * ── On the address that used to be here ─────────────────────────────────────
 * This was `https://osuki.dev/muqun/gateway.sh` until the site split. That one
 * still works and still serves its own direct 302 to the same raw file. What it
 * deliberately does **not** do is redirect here, and this one does not redirect
 * there: a cross-domain hop in the middle of a pipeline ending in `sh` asks the
 * reader to trust a second domain they never typed. Two addresses, one hop
 * each, same file — neither depending on the other still being right.
 * ────────────────────────────────────────────────────────────────────────────
 */
export const gatewayInstallUrl = 'https://muqun.dev/gateway.sh';

export const gatewayInstallCommand = `curl -fsSL ${gatewayInstallUrl} | sh`;

/** The website build bundles the Desktop installer under its canonical URL. */
export const desktopInstallUrl = 'https://muqun.dev/desktop.sh';
export const desktopInstallCommand = `curl -fsSL ${desktopInstallUrl} | sh`;

/**
 * The Windows twins, run from PowerShell or cmd. Windows 10 1809 (Build 17763)
 * or Windows 11, 64-bit: the floor of Win32 ConPTY, which the Gateway's
 * terminal is built on. `/gateway.ps1` is served like `/gateway.sh`;
 * `/desktop.ps1` like `/desktop.sh`.
 */
export const gatewayInstallCommandWindows =
  'powershell -c "irm https://muqun.dev/gateway.ps1 | iex"';
export const desktopInstallCommandWindows =
  'powershell -c "irm https://muqun.dev/desktop.ps1 | iex"';

/** The install blocks' platform switch, macOS and Linux first. */
export type InstallPlatform = 'unix' | 'windows';

/**
 * Download, read, then run — the same file all three times.
 *
 * Deliberately not `curl … | less` followed by `curl … | sh`. That reads well
 * but is two separate requests, so anything able to serve the second one could
 * serve something other than what was reviewed in the first, and a server can
 * tell the difference between a pipe into a pager and a pipe into a shell.
 * Reviewing the artifact you then execute is the only version of this advice
 * that actually holds.
 */
export const gatewayInspectCommand = [
  `curl -fsSL ${gatewayInstallUrl} -o gateway.sh`,
  'less gateway.sh',
  'sh gateway.sh',
].join('\n');

/**
 * Reopening the Gateway's pairing screen, from any terminal.
 *
 * The install script opens it automatically on a first run, so most people
 * never need this. It is on the page anyway because the failure it covers is
 * the one that loses installs: someone runs the command, no QR appears, and
 * they are left looking at a terminal with nothing to scan and nothing to
 * type.
 *
 * `manage` is confirmed against the gateway's own source, which prints this
 * exact line once setup finishes. Deliberately not shortened: a
 * half-remembered version of it opens nothing and says nothing about why.
 */
export const gatewayManageCommand = 'muqun-gateway manage';

/**
 * Where "report a bug" and "ask for a feature" go.
 *
 * The app repository, not the old `muqun-feedback` tracker. A report that can
 * be answered with a commit belongs in the tree that commit lands in, and the
 * repository carries issue templates that ask for the version, the platform
 * and whether the bug reproduces in the offline demo -- the three answers that
 * decide where a report goes next.
 *
 * `muqun-feedback` is not dead and must not be closed: the shipped 1.3.0
 * binary has its address compiled in, so it keeps receiving reports from
 * everyone on that build no matter what this page says.
 *
 * `osuki-dev/muqun-app` is a public, issues-only repository: the app's source
 * moved to the private `muqun-mobile` on 2026-12-21 and a new public
 * repository took the old name, so this address keeps working.
 */
export const feedbackIssueUrl = `https://github.com/${GITHUB_OWNER}/muqun-app/issues/new/choose`;

/**
 * Where the themes live: sources under `src/<id>/` on `main`, and on the
 * `release` branch the built `dist/*.muqun-theme` files with the `index.json`
 * the CLI writes and CI keeps current. The gallery page reads the index and
 * the packages straight from GitHub's raw host, in the browser, so a theme
 * merged there is on the site without a deploy here.
 *
 * Repository and ref come from `themes-repo.ts`, where they can be overridden
 * through the environment; the owner is deliberately not `GITHUB_OWNER` above
 * so that a fork can be pointed at without touching the app's links.
 *
 * Publish the destination before the link: while this repository is private
 * the raw host answers 404 and the gallery shows its empty state. The page is
 * built against the public URL shape regardless; `scripts/themes-dev-source.mjs`
 * is how a maintainer sees it populated before the flip.
 */
const themesRepo = themesRepoConfig(import.meta.env);

export const themesRepoUrl = themesRepo.repoUrl;

/** Root of the release ref's files on the raw host, trailing slash included. Dev proxy only. */
export const themesRawBase = themesRepo.rawBase;

/**
 * What the gallery actually reads: this site's own themes API, served by the
 * Worker from the R2 bucket the themes repository's CI mirrors into. Relative
 * in production, so it follows whatever host the site is on; absolute in
 * `astro dev`, which does not run the Worker, so a fresh checkout with no
 * `.env` still shows the real catalogue.
 */
export const themesApiBase = import.meta.env.PROD ? '/api/themes/' : 'https://muqun.dev/api/themes/';

/** A theme's authored source is this plus its id. */
export const themesSourceBase = themesRepo.sourceBase;

/** The toolchain: how a theme is made. Linked from the gallery's foot. */
export const themeCliRepoUrl = `https://github.com/${GITHUB_OWNER}/muqun-theme-cli`;

export const appStoreUrl = 'https://apps.apple.com/app/muqun/id6793419283';

export const playStoreUrl = 'https://play.google.com/store/apps/details?id=dev.osuki.muqun';

export const supportEmail = 'hello@muqun.dev';
