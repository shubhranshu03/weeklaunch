import { getCurrentUser } from "@/lib/auth";
import { MAX_IMAGE_BYTES, saveImage } from "@/lib/media";

const kinds = new Set(["logo", "shot", "avatar"]);

// A few uploads per person every 10 minutes (per server)
const recent = new Map<string, number[]>();
function limited(userId: string) {
  const now = Date.now();
  const tries = (recent.get(userId) ?? []).filter((t) => now - t < 600_000);
  if (tries.length >= 30) return true;
  recent.set(userId, [...tries, now]);
  if (recent.size > 5000) recent.clear();
  return false;
}

// Uploads one image (logo, screenshot or profile photo) to the user's own folder
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user)
    return Response.json({ error: "Please sign in again." }, { status: 401 });
  if (limited(user.id))
    return Response.json(
      { error: "Too many uploads. Wait a few minutes." },
      { status: 429 },
    );

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const kind = String(form?.get("kind") ?? "");
  if (!(file instanceof File) || !kinds.has(kind))
    return Response.json(
      { error: "Upload failed. Please try again." },
      { status: 400 },
    );
  if (file.size > MAX_IMAGE_BYTES)
    return Response.json(
      { error: "Images must be under 5 MB." },
      { status: 413 },
    );

  const url = await saveImage(
    new Uint8Array(await file.arrayBuffer()),
    user.id,
    kind,
  );
  if (!url)
    return Response.json(
      { error: "Use a PNG, JPG, WebP or GIF image." },
      { status: 415 },
    );
  return Response.json({ url });
}
