"use server";

import { createServiceClient } from "@/lib/supabase/server";
import { formatError } from "@/lib/utils/error";

const BUCKET = "cms-media";
const MAX_SIZE_MB = 10;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

function randomName(ext: string) {
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 8);
  return `${ts}-${rand}.${ext}`;
}

/**
 * Upload a File (from device or drag/drop) to Supabase Storage.
 * Called from client via FormData.
 */
export async function uploadImageFile(formData: FormData): Promise<{ url?: string; error?: string }> {
  const file = formData.get("file") as File | null;
  if (!file) return { error: "No file provided." };

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { error: `File type not allowed. Accepted: JPG, PNG, WEBP, GIF, SVG.` };
  }

  const sizeMB = file.size / (1024 * 1024);
  if (sizeMB > MAX_SIZE_MB) {
    return { error: `File too large (${sizeMB.toFixed(1)} MB). Max: ${MAX_SIZE_MB} MB.` };
  }

  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `uploads/${randomName(ext)}`;

  const supabase = await createServiceClient();

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, buffer, { contentType: file.type, upsert: false });

  if (uploadError) return { error: formatError(uploadError) };

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: data.publicUrl };
}

/**
 * Generate a signed upload URL for direct browser → Supabase Storage uploads.
 * The browser uploads the file directly, bypassing the serverless function body size limit.
 */
export async function getSignedUploadUrl(
  fileName: string,
  contentType: string
): Promise<{ signedUrl?: string; path?: string; publicUrl?: string; error?: string }> {
  try {
    if (!ALLOWED_TYPES.includes(contentType)) {
      return { error: `File type not allowed. Accepted: JPG, PNG, WEBP, GIF, SVG.` };
    }

    const ext = fileName.split(".").pop() ?? "jpg";
    const path = `uploads/${randomName(ext)}`;

    const supabase = await createServiceClient();

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUploadUrl(path);

    if (error) return { error: formatError(error) };

    const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(path);

    return {
      signedUrl: data.signedUrl,
      path: data.path,
      publicUrl: urlData.publicUrl,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[getSignedUploadUrl] Error:", msg);
    return { error: `Failed to create upload URL: ${msg}` };
  }
}

/**
 * Fetch a remote image URL and re-upload it to Supabase Storage.
 * Useful when a user drags an image from the web (browser gives a URL, not a file).
 */
export async function fetchAndUploadUrl(imageUrl: string): Promise<{ url?: string; error?: string }> {
  if (!imageUrl.startsWith("http")) return { error: "Invalid URL." };

  try {
    const response = await fetch(imageUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) return { error: `Could not fetch image (${response.status}).` };

    const contentType = response.headers.get("content-type") ?? "image/jpeg";
    if (!contentType.startsWith("image/")) {
      return { error: "URL does not point to an image." };
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const sizeMB = buffer.byteLength / (1024 * 1024);
    if (sizeMB > MAX_SIZE_MB) {
      return { error: `Remote image too large (${sizeMB.toFixed(1)} MB). Max: ${MAX_SIZE_MB} MB.` };
    }

    const ext = contentType.split("/")[1]?.replace("jpeg", "jpg") ?? "jpg";
    const path = `uploads/web-${randomName(ext)}`;

    const supabase = await createServiceClient();

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, buffer, { contentType, upsert: false });

    if (uploadError) return { error: uploadError.message };

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return { url: data.publicUrl };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { error: `Failed to fetch image: ${msg}` };
  }
}
