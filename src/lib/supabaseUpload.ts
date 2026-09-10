/**
 * Client-side helper: uploads a file directly from the browser to Supabase Storage.
 *
 * Flow:
 *   1. Call the server action `getSignedUploadUrl` to get a signed URL (tiny payload, no file).
 *   2. PUT the file directly from the browser to the signed URL (bypasses Vercel's body limit).
 *   3. Return the public URL.
 */
import { getSignedUploadUrl } from "@/actions/upload";

const MAX_SIZE_MB = 50;

export async function uploadToSupabase(
  file: File
): Promise<{ url?: string; error?: string }> {
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return { error: `File is too large. Maximum size is ${MAX_SIZE_MB} MB.` };
  }

  // 1. Get a signed upload URL from the server (only sends filename + content type)
  const { signedUrl, publicUrl, error } = await getSignedUploadUrl(
    file.name,
    file.type || "image/jpeg"
  );

  if (error || !signedUrl || !publicUrl) {
    return { error: error || "Failed to get upload URL." };
  }

  // 2. Upload the file directly from the browser to Supabase Storage
  try {
    const res = await fetch(signedUrl, {
      method: "PUT",
      headers: {
        "Content-Type": file.type || "image/jpeg",
      },
      body: file,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { error: `Upload failed (${res.status}): ${text || res.statusText}` };
    }

    return { url: publicUrl };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { error: `Upload failed: ${msg}` };
  }
}
