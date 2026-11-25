import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Logos, screenshots and profile photos live in Cloudflare R2 (binding MEDIA)
// and are served by this site at /media/<user id>/<file>.

type R2Object = {
  body: ReadableStream;
  httpEtag: string;
  httpMetadata?: { contentType?: string };
};
type R2Bucket = {
  get(key: string): Promise<R2Object | null>;
  put(
    key: string,
    value: ArrayBuffer | Uint8Array,
    options?: {
      httpMetadata?: { contentType?: string; cacheControl?: string };
    },
  ): Promise<unknown>;
};

export const MEDIA_PATH = "/media/";
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function mediaBucket(): R2Bucket {
  const { env } = getCloudflareContext();
  const bucket = (env as unknown as { MEDIA?: R2Bucket }).MEDIA;
  if (!bucket) throw new Error("The R2 bucket binding MEDIA is missing");
  return bucket;
}

// Trusts the file's first bytes, not the name or what the sender says it is
export function imageType(b: Uint8Array) {
  if (b.length < 12) return null;
  const ascii = (from: number, to: number) =>
    String.fromCharCode(...b.subarray(from, to));
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47)
    return "png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpeg";
  if (ascii(0, 4) === "GIF8") return "gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  return null;
}

// Saves an image in the user's own folder and returns its address on this site.
// Returns null when it isn't a PNG, JPG, WebP or GIF, or is too big.
export async function saveImage(
  bytes: Uint8Array,
  userId: string,
  kind: string,
) {
  if (bytes.length === 0 || bytes.length > MAX_IMAGE_BYTES) return null;
  const type = imageType(bytes);
  if (!type) return null;
  const safeKind = kind.replace(/[^a-z]/g, "").slice(0, 12) || "file";
  const key = `${userId}/${safeKind}-${crypto.randomUUID()}.${type.replace("jpeg", "jpg")}`;
  await mediaBucket().put(key, bytes, {
    httpMetadata: {
      contentType: `image/${type}`,
      cacheControl: "public, max-age=31536000, immutable",
    },
  });
  return `${MEDIA_PATH}${key}`;
}

// True for a file in this user's own folder (so nobody can reuse someone else's)
export const ownMedia = (url: string | null | undefined, userId: string) =>
  !!url && url.startsWith(`${MEDIA_PATH}${userId}/`) && !url.includes("..");
