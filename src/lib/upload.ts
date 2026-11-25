"use client";

const MAX_BYTES = 5 * 1024 * 1024;
const types = ["image/png", "image/jpeg", "image/webp", "image/gif"];

// Uploads an image to the visitor's own folder and returns its address.
// The server checks who is signed in and that the file really is an image.
export async function uploadImage(file: File, _userId: string, kind: string) {
  if (!types.includes(file.type))
    throw new Error("Use a PNG, JPG, WebP or GIF image.");
  if (file.size > MAX_BYTES) throw new Error("Images must be under 5 MB.");

  const body = new FormData();
  body.set("file", file);
  body.set("kind", kind);
  const res = await fetch("/api/upload", { method: "POST", body }).catch(
    () => null,
  );
  const data = (await res?.json().catch(() => null)) as {
    url?: string;
    error?: string;
  } | null;
  if (!res?.ok || !data?.url)
    throw new Error(data?.error ?? "Upload failed. Please try again.");
  return data.url;
}
