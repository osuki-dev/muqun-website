import { expect, test } from "bun:test";
import worker from "../../../worker/index";

function serve(files: Record<string, { text: string; size?: number }>) {
  const reads: string[] = [];
  const env = {
    THEMES: {
      get: async (key: string) => {
        reads.push(key);
        const value = files[key];
        return value
          ? {
              body: new Response(value.text).body!,
              uploaded: new Date("2026-12-29"),
              size: value.size ?? new TextEncoder().encode(value.text).length,
              httpEtag: '"avatar-v1"',
            }
          : null;
      },
    },
  } as unknown as Parameters<typeof worker.fetch>[1];
  return {
    reads,
    request: (path: string, init?: RequestInit) =>
      worker.fetch(
        new Request(`https://muqun.dev/api/bot-avatars/${path}`, init),
        env,
        {} as ExecutionContext,
      ),
  };
}

test("avatar index and versioned portraits have separate cache, MIME and revalidation behavior", async () => {
  const api = serve({
    "dist/bot-avatars/index.json": {
      text: '{"format":"muqun-bot-avatar-index"}',
    },
    "dist/bot-avatars/home/1.0.0.webp": { text: "portrait" },
  });
  const index = await api.request("index.json");
  expect(index.headers.get("Content-Type")).toContain("application/json");
  expect(index.headers.get("Cache-Control")).toBe(
    "public, max-age=60, must-revalidate",
  );
  const portrait = await api.request("home/1.0.0.webp");
  expect(await portrait.text()).toBe("portrait");
  expect(portrait.headers.get("Content-Type")).toBe("image/webp");
  expect(portrait.headers.get("Cache-Control")).toContain("immutable");
  expect(portrait.headers.get("Access-Control-Allow-Origin")).toBe("*");
  expect(portrait.headers.get("X-Content-Type-Options")).toBe("nosniff");
  expect(
    (
      await api.request("home/1.0.0.webp", {
        headers: { "If-None-Match": '"avatar-v1"' },
      })
    ).status,
  ).toBe(304);
  expect(
    await (await api.request("home/1.0.0.webp", { method: "HEAD" })).text(),
  ).toBe("");
});

test("avatar API rejects mutations, path escapes, unsupported formats and oversized stored objects", async () => {
  const api = serve({
    "dist/bot-avatars/home/1.0.0.png": { text: "bad", size: 1024 * 1024 + 1 },
  });
  expect((await api.request("home/1.0.0.png", { method: "POST" })).status).toBe(
    405,
  );
  for (const path of [
    "../bot-avatars/home/%2e%2e%2fsecret",
    "home/01.0.0.webp",
    "home/1.0.0.svg",
    "home/1.0.0.webp/secret",
    "home/1.0.0.webp%00",
    "https:%2f%2fexample.test/a.png",
  ]) {
    expect((await api.request(path)).status).toBe(404);
  }
  expect(api.reads).toEqual([]);
  expect((await api.request("home/1.0.0.png")).status).toBe(502);
  expect((await api.request("unknown/1.0.0.png")).status).toBe(404);
});
