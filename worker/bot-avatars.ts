/** Shared, read-only Bot portraits. IDs are independent of theme selection. */
const API = "/api/bot-avatars/";
const IMAGE_PATH =
  /^[a-z][a-z0-9-]{0,63}\/(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:png|webp)$/;

export function botAvatarObjectKey(path: string): string | null {
  if (path === "" || path === "index.json")
    return "dist/bot-avatars/index.json";
  return path.length <= 160 && IMAGE_PATH.test(path)
    ? `dist/bot-avatars/${path}`
    : null;
}

export async function serveBotAvatars(
  request: Request,
  bucket: R2Bucket,
  commonHeaders: Headers,
): Promise<Response> {
  const headers = new Headers(commonHeaders);
  const error = (status: number, message: string) => {
    headers.set("Content-Type", "application/json; charset=utf-8");
    headers.set("Cache-Control", "no-store");
    return new Response(JSON.stringify({ error: message }), {
      status,
      headers,
    });
  };
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers });
  if (request.method !== "GET" && request.method !== "HEAD")
    return error(405, "method not allowed");
  const path = new URL(request.url).pathname.slice(API.length);
  const key = botAvatarObjectKey(path);
  if (!key) return error(404, "not found");
  const index = key.endsWith("/index.json");
  const object = await bucket.get(key);
  if (!object)
    return error(
      404,
      index ? "no avatar catalogue has been published yet" : "no such avatar",
    );
  if (object.size > (index ? 256 * 1024 : 1024 * 1024)) {
    await object.body.cancel();
    return error(502, "published avatar exceeds its size limit");
  }
  headers.set(
    "Content-Type",
    index
      ? "application/json; charset=utf-8"
      : key.endsWith(".png")
        ? "image/png"
        : "image/webp",
  );
  headers.set(
    "Cache-Control",
    index
      ? "public, max-age=60, must-revalidate"
      : "public, max-age=31536000, immutable",
  );
  headers.set("Content-Length", String(object.size));
  headers.set("ETag", object.httpEtag);
  headers.set("Last-Modified", object.uploaded.toUTCString());
  if (request.headers.get("If-None-Match") === object.httpEtag) {
    await object.body.cancel();
    return new Response(null, { status: 304, headers });
  }
  if (request.method === "HEAD") {
    await object.body.cancel();
    return new Response(null, { status: 200, headers });
  }
  return new Response(object.body, { status: 200, headers });
}
