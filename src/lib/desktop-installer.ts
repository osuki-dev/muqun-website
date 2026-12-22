/** The first line each bundled Desktop installer must start with. */
export const desktopInstallerShebang = {
  "/desktop.sh": "#!/bin/sh\n",
  "/desktop.ps1": "#!/usr/bin/env pwsh\n",
} as const;

export type DesktopInstallerPath = keyof typeof desktopInstallerShebang;

/** Shared by Astro's local/static endpoints and the production Worker. */
export function desktopInstallerResponse(
  request: Request,
  path: DesktopInstallerPath,
  script: string | null,
): Response {
  const headers = new Headers({
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method !== "GET" && request.method !== "HEAD") {
    headers.set("Allow", "GET, HEAD");
    return new Response("Method not allowed\n", { status: 405, headers });
  }
  // Asset bindings can return an HTML fallback. Never send one into a shell.
  if (!script?.startsWith(desktopInstallerShebang[path])) {
    return new Response(
      request.method === "HEAD" ? null : "Desktop installer unavailable\n",
      {
        status: 503,
        headers,
      },
    );
  }
  return new Response(request.method === "HEAD" ? null : script, { headers });
}
