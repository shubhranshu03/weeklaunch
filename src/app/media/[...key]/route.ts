import { mediaBucket } from "@/lib/media";

// Serves uploaded images from R2: /media/<user id>/<file>
export async function GET(
  request: Request,
  ctx: RouteContext<"/media/[...key]">,
) {
  const { key } = await ctx.params;
  const path = key.join("/");
  if (key.length !== 2 || key.some((p) => !p || p === "." || p === ".."))
    return new Response("Not found", { status: 404 });

  const object = await mediaBucket().get(path);
  if (!object) return new Response("Not found", { status: 404 });
  if (request.headers.get("if-none-match") === object.httpEtag)
    return new Response(null, { status: 304 });
  return new Response(object.body, {
    headers: {
      "content-type":
        object.httpMetadata?.contentType ?? "application/octet-stream",
      // File names are unique, so they never change
      "cache-control": "public, max-age=31536000, immutable",
      etag: object.httpEtag,
      "x-content-type-options": "nosniff",
    },
  });
}
